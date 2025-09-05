'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addProduct(formData: FormData) {
  const supabase = createClient()

  // 1. Obtener datos del formulario
  const rawFormData = {
    nombre: formData.get('nombre') as string,
    descripcion: formData.get('descripcion') as string,
    precio: parseFloat(formData.get('precio') as string),
    stock: parseInt(formData.get('stock') as string, 10),
    categoria_id: parseInt(formData.get('categoria_id') as string, 10),
  }
  
  const imageFile = formData.get('imagen') as File

  if (!imageFile || imageFile.size === 0) {
    return redirect('/admin/products/new?message=La imagen del producto es requerida.')
  }

  // 2. Subir imagen a Supabase Storage
  const filePath = `public/${Date.now()}_${imageFile.name}`
  const { error: uploadError } = await supabase.storage
    .from('product-images')
    .upload(filePath, imageFile)

  if (uploadError) {
    console.error('Upload Error:', uploadError)
    return redirect(`/admin/products/new?message=Error al subir la imagen: ${uploadError.message}`)
  }

  // 3. Obtener la URL pública de la imagen
  const { data: { publicUrl } } = supabase.storage
    .from('product-images')
    .getPublicUrl(filePath)

  // 4. Insertar datos del producto en la base de datos
  const { error: insertError } = await supabase.from('Productos').insert([
    { ...rawFormData, imagen_url: publicUrl },
  ])

  if (insertError) {
    console.error('Insert Error:', insertError)
    return redirect(`/admin/products/new?message=Error al crear el producto: ${insertError.message}`)
  }

  // 5. Revalidar caché y redirigir
  revalidatePath('/admin/products')
  redirect('/admin/products')
}

export async function deleteProduct(formData: FormData) {
  const supabase = createClient();
  const id = Number(formData.get('id'));
  const imageUrl = formData.get('imageUrl') as string;

  // 1. Delete image from storage
  if (imageUrl) {
    const imagePath = new URL(imageUrl).pathname.split('/product-images/')[1];
    const { error: storageError } = await supabase.storage
      .from('product-images')
      .remove([imagePath]);

    if (storageError) {
      console.error('Storage Error:', storageError);
      // Consider how to handle this error. Maybe don't block deletion.
    }
  }

  // 2. Delete product from database
  const { error: deleteError } = await supabase
    .from('Productos')
    .delete()
    .match({ id });

  if (deleteError) {
    console.error('Delete Error:', deleteError);
    // You might want to redirect with an error message
    return;
  }

  // 3. Revalidate cache
  revalidatePath('/admin/products');
}

export async function updateProduct(formData: FormData) {
  const supabase = createClient()
  
  const id = Number(formData.get('id'))

  const rawFormData = {
    nombre: formData.get('nombre') as string,
    descripcion: formData.get('descripcion') as string,
    precio: parseFloat(formData.get('precio') as string),
    stock: parseInt(formData.get('stock') as string, 10),
    categoria_id: parseInt(formData.get('categoria_id') as string, 10),
  }

  const newImageFile = formData.get('imagen') as File
  let imageUrl = formData.get('currentImageUrl') as string;

  // If a new image is provided, upload it and delete the old one
  if (newImageFile && newImageFile.size > 0) {
    // 1. Upload new image
    const newFilePath = `public/${Date.now()}_${newImageFile.name}`
    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(newFilePath, newImageFile)

    if (uploadError) {
      console.error('Update Upload Error:', uploadError)
      return redirect(`/admin/products/edit/${id}?message=Error al subir la nueva imagen`)
    }

    // 2. Get new public URL
    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(newFilePath)
    imageUrl = publicUrl;

    // 3. Delete old image
    const oldImagePath = new URL(formData.get('currentImageUrl') as string).pathname.split('/product-images/')[1]
    await supabase.storage.from('product-images').remove([oldImagePath])
  }

  // Update product data in the database
  const { error: updateError } = await supabase
    .from('Productos')
    .update({ ...rawFormData, imagen_url: imageUrl })
    .eq('id', id)

  if (updateError) {
    console.error('Update Error:', updateError)
    return redirect(`/admin/products/edit/${id}?message=Error al actualizar el producto`)
  }

  // Revalidate cache and redirect
  revalidatePath('/admin/products')
  revalidatePath(`/admin/products/edit/${id}`)
  redirect('/admin/products')
}

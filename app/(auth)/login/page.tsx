'use client'

import { login } from './actions'

export default function LoginPage() {
  return (
    <section>
      <h1>Iniciar Sesión (Admin)</h1>
      <form>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
        <br />
        <label htmlFor="password">Contraseña</label>
        <input id="password" name="password" type="password" required />
        <br />
        <button formAction={login}>Entrar</button>
      </form>
    </section>
  )
}


import { createClient } from '@/lib/supabase/server'

export default async function SupabaseTest() {
  const supabase = await createClient()

  const { error } = await supabase
    .from('test_connection')
    .select('*')
    .limit(1)

  return (
    <main>
      <h1>Test Supabase</h1>

     {error?.code === 'PGRST205' ? (
  <p>Connessione a Supabase riuscita! Tabella di prova non ancora creata.</p>
) : error ? (
  <p>Errore: {error.message}</p>
) : (
  <p>Connessione a Supabase riuscita!</p>
)}
    </main>
  )
}

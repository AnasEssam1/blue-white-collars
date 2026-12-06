import { supabase } from './supabase'

export async function uploadWorkerPhoto(workerId: string, file: File) {
  const ext = file.name.split('.').pop()
  const path = ${workerId}/avatar.${ext}

  const { error } = await supabase.storage
    .from('worker-photos')
    .upload(path, file, { upsert: true })
  if (error) throw error

  const { data } = supabase.storage.from('worker-photos').getPublicUrl(path)

  await supabase
    .from('worker_profiles')
    .update({ photo_url: data.publicUrl })
    .eq('id', workerId)

  return data.publicUrl
}
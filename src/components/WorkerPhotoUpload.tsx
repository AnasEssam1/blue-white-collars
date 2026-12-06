'use client'

import { useState } from 'react'
import { uploadWorkerPhoto } from '@/lib/upload-photo'

export default function WorkerPhotoUpload({ workerId }: { workerId: string }) {
  const [file, setFile] = useState<File | null>(null)
  const [url, setUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleUpload() {
    if (!file) return
    setLoading(true)
    try {
      setUrl(await uploadWorkerPhoto(workerId, file))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      <button onClick={handleUpload} disabled={!file || loading}>
        {loading ? 'جاري الرفع...' : 'حفظ الصورة'}
      </button>
      {url && <img src={url} alt="worker" width={120} />}
    </div>
  )
}
import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import { Pasien } from '@/types/auth'
import { EditIcon } from 'lucide-react'
import { useForm } from '@inertiajs/react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import InputError from '@/components/input-error'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'

interface FormPasienProps {
  pasien?: Pasien
}

const FormPasien = ({pasien}: FormPasienProps) => {
  const method = pasien ? 'put' : 'post'
  const route = pasien ? `/data-pasien/${pasien.id}` : '/data-pasien'
  const [open, setOpen] = useState<boolean>(false)
  
  const jenisKelamin = [
    {label: 'Laki-laki', value: 'Laki-laki'},
    {label: 'Perempuan', value: 'Perempuan'},
  ]
  
  const golonganDarah = [
    {label: 'A', value: 'A'},
    {label: 'B', value: 'B'},
    {label: 'AB', value: 'AB'},
    {label: 'O', value: 'O'},
  ]

  const {data, setData, post, put, processing, errors, reset, clearErrors} = useForm({
    nama_lengkap: pasien?.nama_lengkap || '',
    alamat: pasien?.alamat || '',
    nomor_telepon: pasien?.nomor_telepon || '',
    jenis_kelamin: pasien?.jenis_kelamin || '',
    tanggal_lahir: pasien?.tanggal_lahir || '',
    golongan_darah: pasien?.golongan_darah || '',
    pekerjaan: pasien?.pekerjaan || '',
    nomor_ktp: pasien?.nomor_ktp || '',
  });

  const handleSubmit = (e: any) => { // ✅ Gunakan any untuk hindari error TypeScript
    e.preventDefault()

    if(method === 'post'){
      post(route, {
        onSuccess: () => {
          setOpen(false)
          clearErrors()
          reset()
          toast.success('Data pasien berhasil disimpan!')
        },
        onError: (errors) => {
          console.error('Validation errors:', errors)
          toast.error('Terjadi kesalahan. Periksa form Anda.')
        }
      })
    } else {
      put(route, {
        onSuccess: () => {
          setOpen(false)
          clearErrors()
          toast.success('Data pasien berhasil diupdate!')
        },
        onError: (errors) => {
          console.error('Validation errors:', errors)
          toast.error('Terjadi kesalahan. Periksa form Anda.')
        }
      })
    }
  }

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button 
            variant={pasien ? "outline" : "default"}
            size={pasien ? "icon" : "default"}
          >
            {pasien ? <EditIcon size={16}/> : 'Pasien Baru'}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{pasien ? 'Edit Pasien' : 'Tambah Pasien Baru'}</DialogTitle>
            <DialogDescription asChild>
              <div>
                <form className='space-y-3' onSubmit={handleSubmit}>
                  <div>
                    <Label>Nama Lengkap</Label>
                    <Input 
                      type='text' 
                      value={data.nama_lengkap} 
                      onChange={(e) => setData('nama_lengkap', e.target.value)} 
                    />
                    <InputError message={errors.nama_lengkap} className='mt-1' />
                  </div>

                  <div>
                    <Label>Tanggal Lahir</Label>
                    <Input 
                      type='date' 
                      value={data.tanggal_lahir} 
                      onChange={(e) => setData('tanggal_lahir', e.target.value)} 
                    />
                    <InputError message={errors.tanggal_lahir} className='mt-1' />
                  </div>

                  <div>
                    <Label>Jenis Kelamin</Label>
                    <div className='flex gap-4 mt-2'>
                      {jenisKelamin.map((jk, index) => (
                        <label key={index} className='flex items-center gap-2 cursor-pointer'>
                          <input 
                            type="radio" 
                            name="jenis_kelamin" 
                            value={jk.value} 
                            checked={data.jenis_kelamin === jk.value}
                            onChange={(e) => setData('jenis_kelamin', e.target.value)}
                            className='cursor-pointer'
                          />
                          <span>{jk.label}</span>
                        </label>
                      ))}
                    </div>
                    <InputError message={errors.jenis_kelamin} className='mt-1'/>
                  </div>

                  <div>
                    <Label>Golongan Darah</Label>
                    <Select 
                      value={data.golongan_darah} 
                      onValueChange={(value) => setData('golongan_darah', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Golongan Darah" />
                      </SelectTrigger>
                      <SelectContent>
                        {golonganDarah.map((gd, index) => (
                          <SelectItem value={gd.value} key={index}>{gd.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <InputError message={errors.golongan_darah} className='mt-1'/>
                  </div>

                  <div>
                    <Label>Nomor Telepon</Label>
                    <Input 
                      type='text' 
                      value={data.nomor_telepon || ''} 
                      onChange={(e) => setData('nomor_telepon', e.target.value)}
                    />
                    <InputError message={errors.nomor_telepon} className='mt-1'/>
                  </div>

                  <div>
                    <Label>Pekerjaan</Label>
                    <Input 
                      type='text' 
                      value={data.pekerjaan || ''} 
                      onChange={(e) => setData('pekerjaan', e.target.value)}
                    />
                    <InputError message={errors.pekerjaan} className='mt-1'/>
                  </div>

                  <div>
                    <Label>Nomor KTP</Label>
                    <Input 
                      type='text' 
                      value={data.nomor_ktp || ''} 
                      onChange={(e) => setData('nomor_ktp', e.target.value)}
                    />
                    <InputError message={errors.nomor_ktp} className='mt-1'/>
                  </div>

                  <div>
                    <Label>Alamat</Label>
                    <Textarea 
                      value={data.alamat || ''} 
                      onChange={(e) => setData('alamat', e.target.value)} 
                    />
                    <InputError message={errors.alamat} className='mt-1'/>
                  </div>

                  <div className="pt-2">
                    <Button type="submit" className='w-full' disabled={processing}>
                      {processing ? 'Menyimpan...' : (pasien ? 'Update' : 'Simpan')}
                    </Button>
                  </div>
                </form>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default FormPasien
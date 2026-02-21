import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem, Meta, Pasien } from "@/types";
import { Head, router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import { usePage } from '@inertiajs/react'
import CustomPagination from "@/components/custom-pagination";
import { handleChangePerPage } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RefreshCcw, Search } from "lucide-react";
import FormPasien from "./components/FormPasien";

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Data Pasien",
    href: "/data-pasien",
  },
]

const Index = () => {
  const {pasiens}: any = usePage().props
  const [search, setSearch] = useState('')
  const meta = pasiens.meta 
  const path = meta.path

  useEffect(() => {
    console.log(pasiens);
  }, []);

  const searchData = (e: React.FormEvent) => {
    e.preventDefault()
    router.get(path, {search: search}, {preserveState: true, replace: true});
  }

  const clearSearch = () => {
    setSearch('')
    router.get(path, {}, {preserveState: true, replace: true});
  }

  return ( 
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Data Pasien"/>
      <div className="flex items-center gap-x-5 mb-1">
        <select 
          className="border rounded-md px-3 py-2" 
          onChange={(e) => handleChangePerPage(parseInt(e.target.value), path)} 
          defaultValue={meta.per_page}
        >
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
        
        <div className="flex items-center gap-x-1 w-full">
          <Input 
            type="text" 
            placeholder="Cari Pasien..." 
            className="max-w-lg" 
            onChange={(e) => setSearch(e.target.value)} 
            value={search} 
          />
          <Button onClick={(e) => searchData(e)} size={"icon"}>
            <Search size={16} />
          </Button>
          <Button size={"icon"} variant={"outline"} onClick={clearSearch}>
            <RefreshCcw size={16} />
          </Button>
          <div>
            <FormPasien/>
          </div>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 text-center">No</TableHead>
            <TableHead>Nomor Pasien</TableHead>
            <TableHead>Nama</TableHead>
            <TableHead>Jenis Kelamin</TableHead>  
            <TableHead>Usia</TableHead>
            <TableHead className="w-32 text-center">Opsi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pasiens.data.map((pasien: Pasien, index: number) => (
            <TableRow key={pasien.id}> {/* ✅ Gunakan pasien.id sebagai key */}
              <TableCell className="text-center">
                {meta.from + index} {/* ✅ Gunakan meta.from + index untuk nomor urut yang benar */}
              </TableCell>
              <TableCell>{pasien.nomor_pasien}</TableCell>
              <TableCell>{pasien.nama_lengkap}</TableCell>
              <TableCell>{pasien.jenis_kelamin}</TableCell>
              <TableCell>{pasien.usia}</TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <FormPasien pasien={pasien}/> {/* ✅ Pass entire pasien object */}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div>
        <CustomPagination meta={meta} />
      </div>
    </AppLayout>
  )
}

export default Index;
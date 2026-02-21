<?php

namespace App\Http\Controllers;

use App\Http\Requests\PasienStoreRequest;
use App\Http\Resources\PasienResource;
use App\Models\Pasien;
use Inertia\Inertia;

class PasienController extends Controller
{
    public function index()
    {
        $perPage = request()->query('perPage', 25);
        $search = request()->query('search', '');
        
        $query = Pasien::query()->orderBy('nama_lengkap', 'ASC');

        if($search){
            $query->where('nama_lengkap', 'LIKE', "%{$search}%")
                  ->orWhere('nomor_pasien', 'LIKE', "%{$search}%");
        }

        $pasiens = PasienResource::collection($query->paginate($perPage));
        
        return Inertia::render('pasien/Index', compact('pasiens')); 
    }

    public function store(PasienStoreRequest $request)
    {
        Pasien::create($request->validated());
    }
    
    public function update(PasienStoreRequest $request, $id) // ✅ Gunakan $id sebagai parameter
    {
        $pasien = Pasien::findOrFail($id); // ✅ Find by ID
        $pasien->update($request->validated());
    }

    public function destroy($id)
    {
        $pasien = Pasien::findOrFail($id);
        $pasien->delete();
    }
}
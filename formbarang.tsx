'use client'
import Modal from "@/components/modal";
import { TambahBarang } from "@/services/barang";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

export const FormBarang = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [nama_barang, setNamaBarang] = useState("");
    const [deskripsi, setDeskripsi] = useState("");
    const [harga, setHarga] = useState(0);
    const [stok, setStok] = useState(0);
    const [image, setImage] = useState<File | null>(null);
    const router = useRouter();
    const handleSubmit = async (e: React.FormEvent) => {
         e.preventDefault();
            if (!image) {
                toast("Please select an image", { hideProgressBar: true, containerId: `UploadID`, type: "error", autoClose: 3000 })
                return;
            }
            
            const formData = new FormData();
            formData.append("nama_barang", nama_barang);
            formData.append("deskripsi", deskripsi);
            formData.append("harga", harga.toString());
            formData.append("stok", stok.toString());
            formData.append("image", image)
            const response =await TambahBarang(formData);
            if(response.status){
                toast(response.message, { hideProgressBar: true, containerId: `UploadID`, type: "success", autoClose: 2000 })
                setIsOpen(false);
                router.refresh()
            } else {
                toast(response.message, { hideProgressBar: true, containerId: `UploadID`, type: "error", autoClose: 3000 })
            }
        }
    return (
    <div className="mb-6">
        <button
            onClick={() => setIsOpen(true)}
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-2xl shadow-md transition"
        >
            Tambah Barang
        </button>
        <ToastContainer containerId={`UploadID`} />
        <Modal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Tambah Barang"
        >
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-pink-600">
                    Tambah Barang
                </h1>

                <p className="text-slate-500 text-sm mt-1">
                    Lengkapi data barang dengan benar
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label
                        className="block text-slate-700 text-sm font-semibold mb-2"
                        htmlFor="nama_barang"
                    >
                        Nama Barang
                    </label>

                    <input
                        value={nama_barang}
                        onChange={(e) => setNamaBarang(e.target.value)}
                        className="w-full border border-pink-200 rounded-2xl px-4 py-3 text-slate-700 bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        id="nama_barang"
                        type="text"
                        placeholder="Masukkan nama barang"
                    />
                </div>
                <div>
                    <label
                        className="block text-slate-700 text-sm font-semibold mb-2"
                        htmlFor="deskripsi"
                    >
                        Deskripsi
                    </label>

                    <textarea
                        value={deskripsi}
                        onChange={(e) => setDeskripsi(e.target.value)}
                        className="w-full border border-pink-200 rounded-2xl px-4 py-3 text-slate-700 bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        name="deskripsi"
                        id="deskripsi"
                        rows={5}
                        placeholder="Masukkan deskripsi barang"
                    ></textarea>
                </div>
                <div>
                    <label
                        className="block text-slate-700 text-sm font-semibold mb-2"
                        htmlFor="harga"
                    >
                        Harga
                    </label>

                    <input
                        value={harga}
                        onChange={(e) => setHarga(Number(e.target.value))}
                        className="w-full border border-pink-200 rounded-2xl px-4 py-3 text-slate-700 bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        id="harga"
                        type="number"
                        placeholder="Masukkan harga"
                    />
                </div>
                <div>
                    <label
                        className="block text-slate-700 text-sm font-semibold mb-2"
                        htmlFor="stok"
                    >
                        Stok
                    </label>

                    <input
                        value={stok}
                        onChange={(e) => setStok(Number(e.target.value))}
                        className="w-full border border-pink-200 rounded-2xl px-4 py-3 text-slate-700 bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        id="stok"
                        type="number"
                        placeholder="Masukkan stok"
                    />
                </div>
                <div>
                    <label
                        className="block text-slate-700 text-sm font-semibold mb-2"
                        htmlFor="image"
                    >
                        Upload Image
                    </label>

                    <input
                        type="file"
                        id="image"
                        name="image"
                        onChange={(e) => setImage(e.target.files?.[0] || null)}
                        className="w-full border border-dashed border-pink-300 rounded-2xl px-4 py-3 text-slate-600 bg-pink-50 file:bg-pink-500 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-xl file:mr-4 hover:file:bg-pink-600"
                    />
                </div>
                <button
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-2xl shadow-md transition"
                    type="submit"
                >
                    Simpan Barang
                </button>

            </form>

        </Modal>
    </div>
)
}

export default FormBarang
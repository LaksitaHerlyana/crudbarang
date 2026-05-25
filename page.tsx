import { URL_IMAGE } from "@/global";
import { GetBarang } from "../../../services/barang";
import { FormBarang } from "./formbarang";
import './style.css'

 const BarangPage = async () => {
  const { data } = await GetBarang();
      console.log(data);

return (
 <div className="min-h-screen bg-white p-6">

  <div className="bg-gradient-to-r from-pink-500 to-pink-400 rounded-3xl p-8 mb-8 shadow-lg">
    <h1 className="text-3xl font-bold text-white">
      Kelola Barang
    </h1>

    <p className="text-pink-100 mt-2">
      Welcome to the barang management page! Here you can manage your products.
    </p>
  </div>

  <div className="mb-8">
    <FormBarang />
  </div>

  <div className="bg-white rounded-3xl shadow-md border border-pink-100 overflow-hidden">

    <div className="flex items-center justify-between px-6 py-5 border-b border-pink-100 bg-pink-50">
      <h2 className="text-xl font-semibold text-pink-600">
        Data Barang
      </h2>

      <div className="bg-pink-100 text-pink-600 text-sm px-4 py-2 rounded-full font-medium">
        Total Data: {data?.length || 0}
      </div>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full">

        <thead>
          <tr className="bg-pink-100 text-pink-700">

            <th className="px-6 py-4 text-left font-semibold">
              Nama Barang
            </th>

            <th className="px-6 py-4 text-left font-semibold">
              Harga
            </th>

            <th className="px-6 py-4 text-left font-semibold">
              Stok
            </th>

            <th className="px-6 py-4 text-left font-semibold">
              Image
            </th>

            <th className="px-6 py-4 text-left font-semibold">
              Aksi
            </th>

          </tr>
        </thead>

        <tbody>
          {data ? data?.map((item) => (
            <tr
              key={item.id}
              className="border-b border-pink-100 hover:bg-pink-50 transition"
            >

              <td className="px-6 py-5 font-medium text-slate-700">
                {item.nama_barang}
              </td>

              <td className="px-6 py-5 text-slate-600">
                Rp {item.harga}
              </td>

              <td className="px-6 py-5">
                <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm">
                  {item.stok}
                </span>
              </td>

              <td className="px-6 py-5">
                <img
                  src={`${URL_IMAGE}/${item.image}`}
                  alt={item.image}
                  width={100}
                  className="rounded-2xl shadow-sm border border-pink-200"
                />
              </td>

              <td className="px-6 py-5">
                <div className="flex gap-3">

                  <button className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-xl text-sm font-medium transition shadow-sm">
                    Edit
                  </button>

                  <button className="bg-pink-200 hover:bg-pink-300 text-pink-700 px-5 py-2 rounded-xl text-sm font-medium transition">
                    Delete
                  </button>

                </div>
              </td>

            </tr>
          )) : (
            <tr>
              <td
                colSpan={5}
                className="text-center py-10 text-slate-500"
              >
                No data
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  </div>
</div>
)
}

export default BarangPage
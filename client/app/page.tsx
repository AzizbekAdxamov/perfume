"use client";
import { gql, useQuery } from "@apollo/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const GET_BRANDS = gql`
  query GetBrands {
    getBrands {
      id
      name
      image
    }
  }
`;

const GET_PERFUMES = gql`
  query GetPerfumes($filter: PerfumeFilterArgs) {
    getPerfumes(filter: $filter) {
      id
      name
      description
      image
      brand {
        id
        name
      }
      variants {
        id
        price
        size
        concentration
      }
    }
  }
`;

export default function Home() {
  const router = useRouter();
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedConcentration, setSelectedConcentration] = useState<string | null>(null);

  const { data: brandsData } = useQuery(GET_BRANDS);
  const { data: perfumesData, loading, error } = useQuery(GET_PERFUMES, {
    variables: {
      filter: {
        ...(selectedBrandId && { brandId: selectedBrandId }),
        ...(selectedSize && { size: parseInt(selectedSize) }),
        ...(selectedConcentration && { concentration: selectedConcentration }),
      },
    },
  });

  if (loading) return <p className="text-white p-6">Yuklanmoqda...</p>;
  if (error) return <p className="text-red-500 p-6">Xato: {error.message}</p>;

  return (
    <div className="min-h-screen bg-[#0f1115] text-gray-200">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">

        {/* LEFT: FILTERS */}
        <div className="bg-[#151922] p-6 rounded-2xl border border-[#262b36] h-fit">
          <h2 className="text-lg font-semibold mb-4">Filterlar</h2>

          <div className="mb-6">
            <h3 className="text-sm text-gray-400 mb-2">Brand</h3>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="brand" checked={selectedBrandId === null}
                  onChange={() => setSelectedBrandId(null)} className="accent-blue-500" />
                Hammasi
              </label>
              {brandsData?.getBrands?.map((brand: { id: string; name: string }) => (
                <label key={brand.id} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="brand" checked={selectedBrandId === brand.id}
                    onChange={() => setSelectedBrandId(brand.id)} className="accent-blue-500" />
                  {brand.name}
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm text-gray-400 mb-2">Hajm</h3>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="size" checked={selectedSize === null}
                  onChange={() => setSelectedSize(null)} className="accent-blue-500" />
                Hammasi
              </label>
              {["50", "100", "150"].map((size) => (
                <label key={size} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="size" checked={selectedSize === size}
                    onChange={() => setSelectedSize(size)} className="accent-blue-500" />
                  {size} ml
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm text-gray-400 mb-2">Kontsentratsiya</h3>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="concentration" checked={selectedConcentration === null}
                  onChange={() => setSelectedConcentration(null)} className="accent-blue-500" />
                Hammasi
              </label>
              {["Parfum", "Eau de Parfum", "Eau de Toilette"].map((c) => (
                <label key={c} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="concentration" checked={selectedConcentration === c}
                    onChange={() => setSelectedConcentration(c)} className="accent-blue-500" />
                  {c}
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={() => { setSelectedBrandId(null); setSelectedSize(null); setSelectedConcentration(null); }}
            className="w-full bg-[#10141c] border border-[#262b36] rounded-xl p-2 text-sm hover:bg-red-700 transition"
          >
            Filterni tozalash
          </button>
        </div>

        {/* RIGHT: CONTENT */}
        <div className="lg:col-span-3">

          {/* BRANDS CIRCLES */}
          <div className="flex gap-4 overflow-x-auto mb-8 pb-2">
            <div onClick={() => setSelectedBrandId(null)} className="flex flex-col items-center gap-2 cursor-pointer">
              <div className={`w-16 h-16 rounded-full border flex items-center justify-center text-sm transition
                ${!selectedBrandId ? "bg-blue-600 border-blue-400" : "bg-[#151922] border-[#262b36]"}`}>
                All
              </div>
              <span className="text-xs text-gray-400">Hammasi</span>
            </div>

            {brandsData?.getBrands?.map((brand: { id: string; name: string; image?: string }) => (
              <div key={brand.id} onClick={() => router.push(`/brand/${brand.id}`)}
                className="flex flex-col items-center gap-2 cursor-pointer">
                <div className="w-16 h-16 rounded-full border border-[#262b36] overflow-hidden">
                  {brand.image ? (
                    <img
                      src={`http://localhost:5000${brand.image}`}
                      alt={brand.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#151922] flex items-center justify-center text-sm">
                      {brand.name[0].toUpperCase()}
                    </div>
                  )}
                </div>
                <span className="text-xs text-gray-400">{brand.name}</span>
              </div>
            ))}
          </div>

          {/* PERFUME CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perfumesData?.getPerfumes?.length === 0 && (
              <p className="text-gray-400 col-span-3">Parfyumer topilmadi</p>
            )}
            {perfumesData?.getPerfumes?.map((perfume: {
              id: string;
              name: string;
              description: string;
              image?: string;
              brand: { name: string };
              variants: { id: string; price: number; size: number; concentration: string }[];
            }) => (
              <div key={perfume.id}
                className="bg-[#151922] rounded-2xl border border-[#262b36] p-4 hover:bg-[#1b2130] transition">
                
                {/* RASM */}
                <div className="h-40 bg-[#10141c] rounded-xl mb-4 overflow-hidden flex items-center justify-center">
                  {perfume.image ? (
                    <img
                      src={`http://localhost:5000${perfume.image}`}
                      alt={perfume.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-500">Image yo'q</span>
                  )}
                </div>

                <h3 className="font-semibold text-lg">{perfume.name}</h3>
                <p className="text-sm text-blue-400 mb-1">{perfume.brand?.name}</p>
                <p className="text-sm text-gray-400 mb-3">{perfume.description}</p>

                {perfume.variants?.length > 0 && (
                  <div className="border-t border-[#262b36] pt-3">
                    <h4 className="text-xs text-gray-500 mb-2 uppercase">Variantlar</h4>
                    <div className="flex flex-col gap-1">
                      {perfume.variants.map((variant) => (
                        <div key={variant.id}
                          className="flex justify-between items-center bg-[#10141c] rounded-xl px-3 py-2 text-sm">
                          <span className="text-gray-300">{variant.size} ml</span>
                          <span className="text-gray-400 text-xs">{variant.concentration}</span>
                          <span className="text-blue-400 font-semibold">${variant.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
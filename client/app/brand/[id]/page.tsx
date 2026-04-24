"use client";
import { gql, useQuery } from "@apollo/client";
import { useParams } from "next/navigation";

const GET_BRAND_PERFUMES = gql`
  query GetPerfumes {
    getPerfumes {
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

const GET_BRANDS = gql`
  query GetBrands {
    getBrands {
      id
      name
      image
    }
  }
`;

export default function BrandPage() {
  const { id } = useParams();

  const { data: perfumesData, loading, error } = useQuery(GET_BRAND_PERFUMES);
  const { data: brandsData } = useQuery(GET_BRANDS);

  const brand = brandsData?.getBrands?.find((b: { id: string }) => b.id === id);

  const perfumes = perfumesData?.getPerfumes?.filter(
    (p: { brand: { id: string } }) => p.brand?.id === id
  );

  if (loading) return <p className="text-white p-6">Yuklanmoqda...</p>;
  if (error) return <p className="text-red-500 p-6">Xato: {error.message}</p>;

  return (
    <div className="min-h-screen bg-[#0f1115] text-gray-200 p-6">
      {/* HEADER */}
      <div className="mb-8 flex items-center gap-4">
        <a href="/" className="text-blue-400 hover:underline">← Orqaga</a>
        {brand?.image && (
          <img
            src={`http://localhost:5000${brand.image}`}
            alt={brand?.name}
            className="w-16 h-16 rounded-full object-cover border border-[#262b36]"
          />
        )}
        <div>
          <h1 className="text-3xl font-bold">{brand?.name}</h1>
          <p className="text-gray-400">{perfumes?.length} ta parfyumer</p>
        </div>
      </div>

      {/* PERFUME CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {perfumes?.length === 0 && (
          <p className="text-gray-400">Bu brandda parfyumer yo'q</p>
        )}
        {perfumes?.map((perfume: {
          id: string;
          name: string;
          description: string;
          image?: string;
          brand: { name: string };
          variants: { id: string; price: number; size: number; concentration: string }[];
        }) => (
          <div
            key={perfume.id}
            className="bg-[#151922] rounded-2xl border border-[#262b36] p-4 hover:bg-[#1b2130] transition"
          >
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
            <p className="text-sm text-gray-400 mb-4">{perfume.description}</p>

            {/* VARIANTS */}
            {perfume.variants?.length > 0 && (
              <div className="border-t border-[#262b36] pt-3">
                <h4 className="text-xs text-gray-500 mb-2 uppercase">Variantlar</h4>
                <div className="flex flex-col gap-2">
                  {perfume.variants.map((variant) => (
                    <div
                      key={variant.id}
                      className="flex justify-between items-center bg-[#10141c] rounded-xl px-3 py-2 text-sm"
                    >
                      <span className="text-gray-300">{variant.size} ml</span>
                      <span className="text-gray-400">{variant.concentration}</span>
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
  );
}
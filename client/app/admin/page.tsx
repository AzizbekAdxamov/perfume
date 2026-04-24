"use client";
import { gql, useMutation, useQuery } from "@apollo/client";
import { useState } from "react";

const GET_BRANDS = gql`
  query GetBrands {
    getBrands {
      id
      name
    }
  }
`;

const GET_PERFUMES = gql`
  query GetPerfumes {
    getPerfumes {
      id
      name
    }
  }
`;

const CREATE_BRAND = gql`
  mutation CreateBrand($params: Args) {
    createBrand(params: $params) {
      id
      name
    }
  }
`;

const DELETE_BRAND = gql`
  mutation DeleteBrand($id: ID!) {
    deleteBrand(id: $id) {
      id
      name
    }
  }
`;

const CREATE_PERFUME = gql`
  mutation CreatePerfume($params: PerfumeArgs) {
    createPerfume(params: $params) {
      id
      name
      image
    }
  }
`;

const CREATE_VARIANT = gql`
  mutation CreateVariant($params: VariantArgs) {
    createVariant(params: $params) {
      id
      price
      size
      concentration
    }
  }
`;

function AdminPage() {
  // Brand state
  const [brandName, setBrandName] = useState("");
  const [brandImage, setBrandImage] = useState<File | null>(null);
  const [deleteName, setDeleteName] = useState("");

  // Perfume state
  const [perfumeName, setPerfumeName] = useState("");
  const [perfumeDescription, setPerfumeDescription] = useState("");
  const [selectedBrandId, setSelectedBrandId] = useState("");
  const [perfumeImage, setPerfumeImage] = useState<File | null>(null);

  // Variant state
  const [variantPrice, setVariantPrice] = useState("");
  const [variantSize, setVariantSize] = useState("");
  const [variantConcentration, setVariantConcentration] = useState("");
  const [selectedPerfumeId, setSelectedPerfumeId] = useState("");

  const { data: brandsData } = useQuery(GET_BRANDS);
  const { data: perfumesData } = useQuery(GET_PERFUMES);

  const [createBrand, { loading: createBrandLoading, error: brandError }] = useMutation(CREATE_BRAND, {
    refetchQueries: [{ query: GET_BRANDS }],
  });

  const [deleteBrand, { loading: deleteBrandLoading }] = useMutation(DELETE_BRAND, {
    refetchQueries: [{ query: GET_BRANDS }],
  });

  const [createPerfume, { loading: createPerfumeLoading, error: perfumeError }] = useMutation(CREATE_PERFUME, {
    refetchQueries: [{ query: GET_PERFUMES }],
  });

  const [createVariant, { loading: createVariantLoading, error: variantError }] = useMutation(CREATE_VARIANT);

  // Rasm upload funksiyasi
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("image", file);
    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data.url;
  };

  const handleCreateBrand = async () => {
    if (!brandName.trim()) return;
    let imageUrl = "";
    if (brandImage) {
      imageUrl = await uploadImage(brandImage);
    }
    await createBrand({ variables: { params: { name: brandName, image: imageUrl } } });
    setBrandName("");
    setBrandImage(null);
  };

  const handleDeleteBrand = async () => {
    if (!deleteName.trim()) return;
    const brand = brandsData?.getBrands?.find(
      (b: { id: string; name: string }) => b.name.toLowerCase() === deleteName.toLowerCase()
    );
    if (!brand) return alert("Bunday brand topilmadi!");
    await deleteBrand({ variables: { id: brand.id } });
    setDeleteName("");
  };

  const handleCreatePerfume = async () => {
    if (!perfumeName.trim() || !selectedBrandId) return;
    let imageUrl = "";
    if (perfumeImage) {
      imageUrl = await uploadImage(perfumeImage);
    }
    await createPerfume({
      variables: {
        params: {
          name: perfumeName,
          description: perfumeDescription,
          brandId: selectedBrandId,
          image: imageUrl,
        },
      },
    });
    setPerfumeName("");
    setPerfumeDescription("");
    setSelectedBrandId("");
    setPerfumeImage(null);
  };

  const handleCreateVariant = async () => {
    if (!variantPrice || !variantSize || !variantConcentration || !selectedPerfumeId) return;
    await createVariant({
      variables: {
        params: {
          price: parseInt(variantPrice),
          size: parseInt(variantSize),
          concentration: variantConcentration,
          perfumeId: selectedPerfumeId,
        },
      },
    });
    setVariantPrice("");
    setVariantSize("");
    setVariantConcentration("");
    setSelectedPerfumeId("");
  };

  return (
    <main className="min-h-screen bg-[#0f1115] text-gray-200 p-6">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>

      {/* BRAND SECTION */}
      <div className="bg-[#151922] rounded-2xl border border-[#262b36] p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Brand</h2>
        {brandError && <p className="text-red-500 mb-2">{brandError.message}</p>}

        <div className="flex flex-col gap-3 mb-3">
          <input
            type="text"
            placeholder="Brand nomi..."
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          />
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-400">Brand rasmi:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setBrandImage(e.target.files?.[0] || null)}
              className="text-sm text-gray-400"
            />
            {brandImage && (
              <img
                src={URL.createObjectURL(brandImage)}
                className="w-12 h-12 rounded-xl object-cover"
              />
            )}
          </div>
          <button
            onClick={handleCreateBrand}
            disabled={createBrandLoading}
            className="bg-green-700 hover:bg-green-600 px-4 py-2 rounded-xl"
          >
            {createBrandLoading ? "Yaratilmoqda..." : "Yaratish"}
          </button>
        </div>

        <div className="flex gap-3 items-center">
          <input
            type="text"
            placeholder="O'chirish uchun brand nomi..."
            value={deleteName}
            onChange={(e) => setDeleteName(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2 flex-1"
          />
          <button
            onClick={handleDeleteBrand}
            disabled={deleteBrandLoading}
            className="bg-red-700 hover:bg-red-600 px-4 py-2 rounded-xl"
          >
            {deleteBrandLoading ? "O'chirilmoqda..." : "O'chirish"}
          </button>
        </div>

        {/* BRANDS LIST */}
        <div className="mt-4 flex gap-2 flex-wrap">
          {brandsData?.getBrands?.map((brand: { id: string; name: string }) => (
            <span key={brand.id} className="bg-[#10141c] border border-[#262b36] px-3 py-1 rounded-xl text-sm">
              {brand.name}
            </span>
          ))}
        </div>
      </div>

      {/* PERFUME SECTION */}
      <div className="bg-[#151922] rounded-2xl border border-[#262b36] p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Parfyumer</h2>
        {perfumeError && <p className="text-red-500 mb-2">{perfumeError.message}</p>}

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Parfyumer nomi..."
            value={perfumeName}
            onChange={(e) => setPerfumeName(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          />
          <input
            type="text"
            placeholder="Tavsif..."
            value={perfumeDescription}
            onChange={(e) => setPerfumeDescription(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          />
          <select
            value={selectedBrandId}
            onChange={(e) => setSelectedBrandId(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          >
            <option value="">Brand tanlang...</option>
            {brandsData?.getBrands?.map((brand: { id: string; name: string }) => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-400">Parfyumer rasmi:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPerfumeImage(e.target.files?.[0] || null)}
              className="text-sm text-gray-400"
            />
            {perfumeImage && (
              <img
                src={URL.createObjectURL(perfumeImage)}
                className="w-12 h-12 rounded-xl object-cover"
              />
            )}
          </div>
          <button
            onClick={handleCreatePerfume}
            disabled={createPerfumeLoading}
            className="bg-green-700 hover:bg-green-600 px-4 py-2 rounded-xl"
          >
            {createPerfumeLoading ? "Yaratilmoqda..." : "Parfyumer yaratish"}
          </button>
        </div>
      </div>

      {/* VARIANT SECTION */}
      <div className="bg-[#151922] rounded-2xl border border-[#262b36] p-6">
        <h2 className="text-xl font-semibold mb-4">Variant</h2>
        {variantError && <p className="text-red-500 mb-2">{variantError.message}</p>}

        <div className="flex flex-col gap-3">
          <select
            value={selectedPerfumeId}
            onChange={(e) => setSelectedPerfumeId(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          >
            <option value="">Parfyumer tanlang...</option>
            {perfumesData?.getPerfumes?.map((perfume: { id: string; name: string }) => (
              <option key={perfume.id} value={perfume.id}>{perfume.name}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Narx ($)..."
            value={variantPrice}
            onChange={(e) => setVariantPrice(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          />
          <input
            type="number"
            placeholder="Hajm (ml)..."
            value={variantSize}
            onChange={(e) => setVariantSize(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          />
          <select
            value={variantConcentration}
            onChange={(e) => setVariantConcentration(e.target.value)}
            className="bg-[#10141c] border border-[#262b36] rounded-xl p-2"
          >
            <option value="">Kontsentratsiya tanlang...</option>
            <option value="Parfum">Parfum</option>
            <option value="Eau de Parfum">Eau de Parfum</option>
            <option value="Eau de Toilette">Eau de Toilette</option>
          </select>
          <button
            onClick={handleCreateVariant}
            disabled={createVariantLoading}
            className="bg-green-700 hover:bg-green-600 px-4 py-2 rounded-xl"
          >
            {createVariantLoading ? "Yaratilmoqda..." : "Variant yaratish"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default AdminPage;
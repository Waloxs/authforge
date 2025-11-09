"use client";

import { AppSidebar } from "../common/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useUser } from "../common/userData";
import axios from "axios";
import { useEffect, useState } from "react";


export default function Dashboard() {
  const { user, loading } = useUser();
  const [userImage, setUserImage] = useState<string | null>(null);

  useEffect(() => {
    if (user?.image) {
      setUserImage(user.image);
    }
  }, [user]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    e.preventDefault();

    const file = e.target.files?.[0];
    if (!file || !user) return;

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("userId", user.id);

      const response = await axios.post("/api/upload", formData);

      console.log("Upload bem-sucedido:", response.data);

      setUserImage(response.data.image);

    } catch (error) {
      console.error("Erro no upload:", error);
    }
  }

  if (loading) return <div>Carregando...</div>;
  if (!user) {
    window.location.href = "/";
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarTrigger />
      <div className="w-full flex flex-col gap-4 justify-center items-center">

        {userImage ? (
          <>
            <img
              src={userImage}
              alt="Profile Picture"
              className="w-[20%] object-cover rounded-full aspect-square"
            />

            <div onChange={handleFileChange}>
              <input
                type="file"
                onChange={handleFileChange}
                className="cursor-pointer h-full"
              />
            </div>
          </>
        ) : (
          <div className="bg-gray-500 w-[10%] rounded-full text-white text-7xl font-medium flex justify-center items-center aspect-square relative">
            <input
              type="file"
              onChange={handleFileChange}
              className="w-full h-full opacity-0 cursor-pointer"
            />
            <span className="absolute">{user?.name[0]}</span>
          </div>
        )}

        <span className="text-5xl font-poppins">
          Seja bem-vindo {user?.name.toUpperCase()}!
        </span>
      </div>
    </SidebarProvider>
  );
}

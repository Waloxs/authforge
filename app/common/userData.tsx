"use client";

import { useState, useEffect } from "react";
import { authClient } from "../lib/auth.client";

export interface UserType {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export function useUser() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const session = await authClient.getSession();
      setUser(session?.data?.user ?? null);
      setLoading(false);
    };
    fetchUser();
  }, []);

  return { user, loading };
}

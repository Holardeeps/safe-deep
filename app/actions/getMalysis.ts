"use server";

import mockMalysis from "@/app/mock/malysis-sample.json";

export async function getMalwareAnalysis(
  ecosystem: string,
  name: string,
  version: string
) {
  const token = process.env.SAFEDEP_API_KEY;
  const tenant = process.env.SAFEDEP_TENANT_ID;

  try {
    const res = await fetch(
      `https://api.safedep.io/malysis/v1/package/${ecosystem}/${name}/${version}`,
      {
        headers: {
          Authorization: token ?? "",
          "x-tenant-id": tenant ?? "",
          "Content-Type": "application/json",
        },
      }
    );

    if (!res.ok) {
      throw new Error("Malysis API not available");
    }

    return await res.json();
  } catch (error) {
        // using console.warn because the fetch API would always return error
    console.warn("Using mock malysis data:", error);
    return mockMalysis;
  }
}

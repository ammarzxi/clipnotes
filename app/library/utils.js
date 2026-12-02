"use client";

import { useRouter } from "next/navigation";

export default function completeImport() {
    const router = useRouter();

    function refresh() {
        router.refresh();
    }

    return refresh
}
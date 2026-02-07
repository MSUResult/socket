"use client";

import { useAuth, UserButton } from "@clerk/nextjs";
import { Video } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import Container from "./Container";

export default function Navbar() {
  const router = useRouter();
  const { userId } = useAuth();
  return (
    <div className="sticky top-0 border border-b-primary/10">
      <Container>
        <div className="flex justify-between items-center">
          <div
            className="flex items-center gap-1 cursor-pointer"
            onClick={() => router.push("/")}
          >
            <Video />
            <div className="font-bold text-xl "></div>
          </div>
        </div>

        <div className="flex gap-3 items-center">
          {userId ? (
            <UserButton />
          ) : (
            <>
              <Button
                onClick={() => router.push("/sign-in")}
                size="sm"
                variant="outline"
              >
                Sign In
              </Button>
              <Button
                onClick={() => router.push("/sign-up")}
                size="sm"
                variant="outline"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </Container>
    </div>
  );
}

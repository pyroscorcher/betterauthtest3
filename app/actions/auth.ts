"use server";
import { auth } from "@/lib/auth";

export async function signUpAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;

    await auth.api.signupEmail({
        body: {
            email,
            password,
            profile: { name },
        }
    }); 

    redirect("/dashboard");
}

export async function signInAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    await auth.api.signinEmail({
        body: {
            email,
            password,
        }
    });
    redirect("/dashboard");
}

export async function signOutAction() {
    await auth.api.signout();
    redirect("/");
}
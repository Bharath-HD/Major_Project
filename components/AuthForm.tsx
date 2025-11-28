// components/AuthForm.tsx
"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    FormDescription,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import {useRouter} from "next/navigation";

type FormType = "sign-in" | "sign-up";

const authFormSchema = (type: FormType) =>
    z.object({
        // Name required only for sign-up
        name:
            type === "sign-up"
                ? z
                    .string()
                    .min(3, "Name must be at least 3 characters long")
                : z.string().optional(),
        email: z.string().email("Please enter a valid email address"),
        password: z
            .string()
            .min(3, "Password must be at least 3 characters long"),
    });

type AuthFormProps = {
    type: FormType;
};

const AuthForm = ({ type }: AuthFormProps) => {
    const router = useRouter();
    const isSignIn = type === "sign-in";
    const formSchema = authFormSchema(type);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: isSignIn ? undefined : "",
            email: "",
            password: "",
        },
    });

    const onSubmit = (values: z.infer<typeof formSchema>) => {
        try {
            if (type === "sign-up") {
                toast.success("Sign up successfully");
                router.push('/sign-in')
            } else {
                toast.success("Sign up successfully");
                router.push('/')
            }
            toast.success(
                type === "sign-up" ? "Account created successfully" : "Signed in"
            );
        } catch (error) {
            console.error(error);
            toast.error(`There was an error: ${String(error)}`);
        }
    };

    return (
        <div className="card-border lg:min-w-[566px]">
            <div className="flex flex-col gap-6 card py-14 px-10">
                <div className="flex flex-row gap-2 justify-center items-center">
                    <Image
                        src="/alvas-org-logo-white.webp"
                        alt="logo"
                        height={32}
                        width={38}
                    />
                    <h2 className="text-primary-100 text-xl font-semibold">PrepWise</h2>
                </div>
                <div className="flex justify-center text-center">
                    <h3 className="text-lg font-medium">
                        Practice job interviews with AI
                    </h3>
                </div>
            </div>

            <div className="flex flex-col ml-5 mt-4">
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="w-full space-y-6 form"
                    >
                        {/* Name field only for sign-up */}
                        {!isSignIn && (
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Your full name" {...field} />
                                        </FormControl>
                                        <FormDescription>
                                            This will be used on your profile.
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}

                        {/* Email */}
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="you@example.com"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Password */}
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="********" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button className="btn w-full" type="submit">
                            {isSignIn ? "Sign In" : "Create an Account"}
                        </Button>
                    </form>
                </Form>
            </div>

            <p className="text-center mt-4 mb-4 text-sm">
                {isSignIn ? "No account yet?" : "Have an account already?"}
                <Link
                    href={isSignIn ? "/sign-up" : "/sign-in"}
                    className="font-bold text-user-primary ml-1"
                >
                    {isSignIn ? "Sign Up" : "Sign In"}
                </Link>
            </p>
        </div>
    );
};

export default AuthForm;

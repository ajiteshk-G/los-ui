"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Loader2, Send, CheckCircle, ArrowRight } from "lucide-react";

import { loanApplicationSchema } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type LoanApplicationFormValues = z.infer<typeof loanApplicationSchema>;

export function LoanApplicationForm() {
    const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
    const [applicationId, setApplicationId] = useState("");

    const form = useForm<LoanApplicationFormValues>({
        resolver: zodResolver(loanApplicationSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            aadhar: "",
            pan: "",
            email: "",
            phone: "",
            loanAmount: 10000,
            loanType: undefined,
        },
    });

    const onSubmit = async (data: LoanApplicationFormValues) => {
        setFormState("loading");
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const newApplicationId = `CBL-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        setApplicationId(newApplicationId);
        
        console.log("Form Submitted:", data);
        setFormState("success");
    };

    if (formState === "success") {
        return (
            <Card className="w-full max-w-4xl mx-auto shadow-lg">
                <CardHeader className="text-center">
                    <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4"/>
                    <CardTitle className="text-2xl">Application Submitted!</CardTitle>
                    <CardDescription>Thank you for choosing Cymbal Bank.</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-muted-foreground mb-2">Your application has been received. Your unique application ID is:</p>
                    <p className="text-2xl font-mono bg-muted p-3 rounded-md text-primary font-bold">{applicationId}</p>
                    <p className="mt-4 text-muted-foreground">We will review your application and contact you within 3-5 business days. Please keep this ID for your records.</p>
                </CardContent>
                 <CardFooter>
                    <Button onClick={() => window.location.reload()} className="w-full">
                        Submit Another Application
                    </Button>
                </CardFooter>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-4xl mx-auto shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl">Loan Application</CardTitle>
                <CardDescription>Please fill out the form below to apply for a loan.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="firstName" render={({ field }) => (
                                <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="lastName" render={({ field }) => (
                                <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="aadhar" render={({ field }) => (
                                <FormItem><FormLabel>Aadhar Number</FormLabel><FormControl><Input placeholder="1234 5678 9012" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="pan" render={({ field }) => (
                                <FormItem><FormLabel>PAN Number</FormLabel><FormControl><Input placeholder="ABCDE1234F" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="john.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="phone" render={({ field }) => (
                                <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="+91 12345 67890" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </div>
                        
                        <FormField control={form.control} name="loanAmount" render={({ field }) => (
                                <FormItem><FormLabel>Loan Amount (USD)</FormLabel><FormControl><Input type="number" placeholder="10000" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />

                        <FormField control={form.control} name="loanType" render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormLabel>Select Loan Type</FormLabel>
                                <FormControl>
                                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col md:flex-row gap-4">
                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                            <FormControl><RadioGroupItem value="personal" /></FormControl>
                                            <Label className="font-normal">Personal Loan</Label>
                                        </FormItem>
                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                            <FormControl><RadioGroupItem value="home" /></FormControl>
                                            <Label className="font-normal">Home Loan</Label>
                                        </FormItem>
                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                            <FormControl><RadioGroupItem value="car" /></FormControl>
                                            <Label className="font-normal">Car Loan</Label>
                                        </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />

                        <Button type="submit" className="w-full md:w-auto" disabled={formState === 'loading'}>
                            {formState === 'loading' ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    Submit Application
                                    <Send className="ml-2 h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}

"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { signIn, useSession } from "next-auth/react"
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Card, CardContent } from "@/components/ui/Card"
import { toast } from "sonner"

export default function SignInPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (status === "authenticated" && session) {
      router.push("/")
    }
  }, [session, status, router])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.email.trim()) {
      newErrors.email = "ایمیل الزامی است"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "ایمیل نامعتبر است"
    }

    if (!formData.password) {
      newErrors.password = "رمز عبور الزامی است"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error("ایمیل یا رمز عبور اشتباه است")
        return
      }

      toast.success("ورود با موفقیت انجام شد")
      router.push("/")
      router.refresh()
    } catch {
      toast.error("خطا در برقراری ارتباط با سرور")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="section-padding">
      <div className="container-luxury">
        <div className="flex justify-center items-center min-h-[60vh]">
          <Card variant="luxury" className="w-full max-w-md">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-black-900 mb-2">
                  ورود به حساب کاربری
                </h1>
                <p className="text-leather-600">
                  به حساب خود وارد شوید
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label="ایمیل"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  error={errors.email}
                  icon={<Mail className="h-5 w-5 text-leather-400" />}
                  dir="ltr"
                />

                <div className="relative">
                  <Input
                    label="رمز عبور"
                    type={showPassword ? "text" : "password"}
                    placeholder="رمز عبور خود را وارد کنید"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    error={errors.password}
                    icon={<Lock className="h-5 w-5 text-leather-400" />}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-10 top-[38px] text-leather-400 hover:text-leather-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-leather-300 text-gold-muted-600 focus:ring-gold-muted-500"
                    />
                    <span className="text-sm text-leather-600">مرا به خاطر بسپار</span>
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-sm text-gold-muted-600 hover:text-gold-muted-700"
                  >
                    رمز عبور را فراموش کرده‌اید؟
                  </Link>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  isLoading={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      در حال ورود...
                    </>
                  ) : (
                    "ورود"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-leather-600">
                  حساب کاربری ندارید؟{" "}
                  <Link
                    href="/sign-up"
                    className="text-gold-muted-600 hover:text-gold-muted-700 font-medium"
                  >
                    ثبت نام کنید
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

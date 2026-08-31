"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { User, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Card, CardContent } from "@/components/ui/Card"
import { toast } from "sonner"

export default function SignUpPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (status === "authenticated" && session) {
      router.push("/")
    }
  }, [session, status, router])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "نام الزامی است"
    }

    if (!formData.email.trim()) {
      newErrors.email = "ایمیل الزامی است"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "ایمیل نامعتبر است"
    }

    if (!formData.password) {
      newErrors.password = "رمز عبور الزامی است"
    } else if (formData.password.length < 6) {
      newErrors.password = "رمز عبور باید حداقل ۶ کاراکتر باشد"
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "رمز عبور مطابقت ندارد"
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
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        toast.error(data.error || "خطا در ثبت نام")
        return
      }

      toast.success("ثبت نام با موفقیت انجام شد")
      router.push("/sign-in")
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
                  ثبت نام
                </h1>
                <p className="text-leather-600">
                  حساب کاربری جدید ایجاد کنید
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label="نام کامل"
                  type="text"
                  placeholder="نام خود را وارد کنید"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  error={errors.name}
                  icon={<User className="h-5 w-5 text-leather-400" />}
                />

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
                    placeholder="حداقل ۶ کاراکتر"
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

                <Input
                  label="تکرار رمز عبور"
                  type="password"
                  placeholder="رمز عبور را مجدداً وارد کنید"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  error={errors.confirmPassword}
                  icon={<Lock className="h-5 w-5 text-leather-400" />}
                />

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  isLoading={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      در حال ثبت نام...
                    </>
                  ) : (
                    "ثبت نام"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-leather-600">
                  قبلاً ثبت نام کرده‌اید؟{" "}
                  <Link
                    href="/sign-in"
                    className="text-gold-muted-600 hover:text-gold-muted-700 font-medium"
                  >
                    وارد شوید
                  </Link>
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-leather-100">
                <p className="text-center text-sm text-leather-500">
                  با ثبت نام، شما{" "}
                  <Link href="/terms" className="text-gold-muted-600 hover:underline">
                    شرایط و قوانین
                  </Link>{" "}
                  و{" "}
                  <Link href="/privacy" className="text-gold-muted-600 hover:underline">
                    حریم خصوصی
                  </Link>{" "}
                  ما را می‌پذیرید.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

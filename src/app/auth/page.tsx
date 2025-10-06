import AuthForm from '@/components/AuthForm'
import AppShell from '@/components/AppShell'


export default function AuthPage() {
return (
<AppShell>
<div className="container mx-auto px-6 lg:px-20 py-20">
<AuthForm />
</div>
</AppShell>
)
}
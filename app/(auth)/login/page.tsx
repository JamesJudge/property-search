import ContinueWithGoogleButton from '@/components/ui/continue-with-google-button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/dist/client/link';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  return (
    <Card className="w-full max-w-md mx-auto mt-20">
      <CardHeader className="">
        <CardTitle className="font-bold text-3xl">Login</CardTitle>
        <CardDescription className="">
          Please log in to your account or continue with Google
        </CardDescription>
      </CardHeader>
      <CardContent className="">
        <ContinueWithGoogleButton />
        <div className="flex items-center justify-center my-4">
            or
        </div>
        <form className="">
            <div className="grid w-full items-center gap-4">
                <div className="flex flex-col space-y-1.5 text-sm">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                        Email
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="email"
                        type="email"
                        placeholder="Email"
                    />
                </div>
                <div className="flex flex-col space-y-1.5 text-sm">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                        id="password"
                        type="password"
                        placeholder="******************"
                    />
                </div>
                <div className="flex flex-col space-y-1.5 text-sm">
                    <Button
                        variant="default"
                        className=""
                        type="button"
                    >
                        Login
                    </Button>
                </div>
                <div className="flex flex-col space-y-1.5 text-sm">
                    <span>Forgot password? <Link href="/forgot-password" className="text-blue-500 hover:text-blue-700">Click here</Link> to reset it.</span>
                </div>
            </div>
            

        </form>
      </CardContent>
    </Card>
  );
}
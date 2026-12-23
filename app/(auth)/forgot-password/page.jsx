import ContinueWithGoogleButton from '@/components/ui/continue-with-google-button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ForgotPasswordPage() {
  return (
    <Card className="w-full max-w-md mx-auto mt-20">
      <CardHeader className="">
        <CardTitle className="font-bold text-3xl">Forgot Password</CardTitle>
        <CardDescription className="">
          Enter your email address to receive a password reset link. 
        </CardDescription>
      </CardHeader>
      <CardContent className="">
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
                    <Button
                        variant="default"
                        type="button"
                    >
                        Reset Password
                    </Button>
                </div>
            </div>
            

        </form>
      </CardContent>
    </Card>
  );
}
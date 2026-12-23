import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ContinueWithGoogleButton from "@/components/ui/continue-with-google-button";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return (
    <Card className="w-full max-w-md mx-auto mt-20">
      <CardHeader className="">
        <CardTitle className="font-bold text-3xl">Register</CardTitle>
        <CardDescription className="">
          Please register for a new account or continue with Google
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
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                        Full Name
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="name"
                        type="name"
                        placeholder="Full Name"
                    />
                </div>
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
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Confirm Password
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                        id="confirmPassword"
                        type="confirmPassword"
                        placeholder="******************"
                    />
                </div>
                <div className="flex flex-col space-y-1.5 text-sm">
                    <Button
                        variant="default" 
                        type="button"
                    >
                        Register New Account
                    </Button>
                </div>
            </div>
            

        </form>
      </CardContent>
    </Card>
  );
}   
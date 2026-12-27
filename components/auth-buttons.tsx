"use client";
import { useAuth } from '@/context/auth';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function AuthButtons() {
    const auth = useAuth();
    const router = useRouter();

    return (
        <div>
            {auth?.user ? (
                <DropdownMenu>
                    <DropdownMenuTrigger>   
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={auth.user.photoURL ?? undefined} alt={auth.user.displayName ?? undefined} />
                            <AvatarFallback>{auth.user.displayName?.charAt(0) ?? "?"}</AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">{auth.user.displayName}</p>
                                    <p className="text-xs leading-none text-muted-foreground">{auth.user.email}</p>
                                </div>
                            </DropdownMenuLabel>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        {auth.customClaims?.admin ? (
                            <>
                            <DropdownMenuItem className="cursor-pointer">
                                <Link href="/admin-dashboard">Admin Dashboard</Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            </>
                        ) : null}
                        <DropdownMenuItem className="cursor-pointer">
                            <Link href="/my-account">My Account</Link>
                        </DropdownMenuItem>
                        {!auth.customClaims?.admin ? (
                        <DropdownMenuItem className="cursor-pointer">
                            <Link href="/favorites">Favorites</Link>
                        </DropdownMenuItem>
                        ) : null}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="cursor-pointer" onClick={async () => {await auth.logOut(); router.refresh()}}>
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <div className="flex gap-2 items-center">
                    <Link href="/login" className="hover:text-sky-300 uppercase tracking-widest ">Login</Link>
                    <div className="h-8 w-[1px] bg-white/50"/>
                    <Link href="/register" className="hover:text-sky-300 uppercase tracking-widest">Register</Link>
                </div>
            )}
        </div>  
    );
}

"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearWorkspace, setActiveOrganization } from "@/store/slices/workspaceSlice";
import { baseApi } from "@/store/api/baseApi";
import { useLogoutMutation } from "@/store/api/authApi";
import type { AuthenticationResult } from "@/features/auth/auth.types";
export function AppTopbar({session,onMenu}: {session: AuthenticationResult; onMenu: ()=>void}) {const [logout,{isLoading}]=useLogoutMutation(); const [error,setError]=useState(false); const dispatch=useAppDispatch(); const activeId=useAppSelector(state=>state.workspace.activeOrganizationId); const officeMemberships=session.memberships.filter(m=>["OWNER","ADMIN","MANAGER","ACCOUNTING"].includes(m.role)); const router=useRouter(); const [light,setLight]=useState(false);
 async function signOut(){try{await logout().unwrap(); dispatch(clearWorkspace()); dispatch(baseApi.util.resetApiState()); router.replace("/login");}catch{setError(true);}}
 return <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-background px-4"><button onClick={onMenu} className="lg:hidden" aria-label="Toggle navigation">Menu</button><select aria-label="Organization" className="max-w-48 rounded-lg border bg-card p-2 text-sm" value={activeId ?? ""} onChange={e=>{const m=officeMemberships.find(m=>m.organizationId===e.target.value); if(m)dispatch(setActiveOrganization({id:m.organizationId,name:m.organization.name}));}}>{officeMemberships.map(m=><option key={m.id} value={m.organizationId}>{m.organization.name}</option>)}</select><div className="ml-auto flex items-center gap-3 text-sm"><button onClick={()=>{document.documentElement.classList.toggle("theme-light",!light);setLight(!light);}}>{light?"Dark":"Light"}</button><span className="hidden sm:inline">{session.user.firstName} {session.user.lastName}</span><button disabled={isLoading} onClick={signOut} className="rounded-lg border px-3 py-1.5">Sign out</button>{error&&<span role="alert" className="text-destructive">Sign out failed</span>}</div></header>; }

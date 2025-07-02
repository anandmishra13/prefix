import NextAuth from "next-auth";
import AzureADProvider from "next-auth/providers/azure-ad";
import { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    AzureADProvider({
      clientId: process.env.AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
      tenantId: process.env.AZURE_AD_TENANT_ID!,
      authorization: {
        params: {
          scope: "openid profile email User.Read",
        },
      },
    }),
  ],
  // pages: {
  //     signIn: '/auth/signin',
  //     signOut: '/auth/signout',
  // },
  // callbacks: {
  //   async signOut({ token }) {
  //     // Clear any custom token data
  //     if (token?.accessToken) {
  //       // You could revoke the token here if needed
  //       console.log("Clearing access token");
  //     }
  //     return true;
  //   },
  // },
  // events: {
  //   async signOut({ token }) {
  //     console.log("User signed out - clearing session");
  //   },
  // },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

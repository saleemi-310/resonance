// app/api/auth/[...nextauth]/route.ts

import NextAuth, { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import SpotifyProvider from "next-auth/providers/spotify";

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),

    SpotifyProvider({
      clientId: process.env.SPOTIFY_CLIENT_ID as string,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET as string,

      authorization: {
        params: {
          scope: "user-top-read",

          // Forces Spotify account picker every login
          show_dialog: true,
        },
      },
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  callbacks: {
    async jwt({ token, account, profile }) {
      // Store provider + access token
      if (account) {
        token.provider = account.provider;
        token.accessToken = account.access_token;
      }

      // GitHub-specific identity
      if (
        account?.provider === "github" &&
        profile &&
        "login" in profile
      ) {
        token.githubUsername = profile.login as string;
      }

      // Spotify-specific identity
      if (
        account?.provider === "spotify" &&
        profile &&
        "id" in profile
      ) {
        token.spotifyId = profile.id as string;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.provider = token.provider as string;

        // Attach provider-specific identities
        session.user.githubUsername =
          token.githubUsername as string;

        session.user.spotifyId =
          token.spotifyId as string;
      }

      session.accessToken = token.accessToken as string;

      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import GitHubProvider from 'next-auth/providers/github'
import LinkedInProvider from 'next-auth/providers/linkedin'
import mongoose from 'mongoose';
import User from '@/app/models/User';
import Payment from '@/app/models/Payment';
import connectDB from '@/app/db/connectDb';


export const authioptions =  NextAuth({
  providers: [
    // OAuth authentication providers...
    GitHubProvider({
        clientId: process.env.GITHUB_ID,
        clientSecret: process.env.GITHUB_SECRET 
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET
    }),

    LinkedInProvider({
      clientId: process.env.LINKEDIN_ID,
      clientSecret: process.env.LINKEDIN_SECRET,
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET, 
  callbacks:{
    async signIn({ user, account }) {
      if(account.provider == "github" || account.provider == "google"){
     
        await connectDB();
        const currentUser = await User.findOne({ email: user.email })

        if(!currentUser){
          const newUser = new User({
            email: user.email,
            username: user.email.split("@")[0],
          })
          await newUser.save();
        } 
        return true     
      }
      return false
    },
    async session({ session, user, token }){
      await connectDB();
      const dbUser = await User.findOne({email: session.user.email})
      if(dbUser){
        session.user.name = dbUser.username 
      }
      return session
    }
  }
})
export { authioptions as GET, authioptions as POST }
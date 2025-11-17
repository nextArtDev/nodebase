import { z } from 'zod'
import { baseProcedure, createTRPCRouter, protectedProcedure } from '../init'
import { prisma } from '@/lib/prisma'
import { google } from '@ai-sdk/google'
import { generateText } from 'ai'
import OpenAI from 'openai'

export const appRouter = createTRPCRouter({
  //   hello: baseProcedure
  //     .input(
  //       z.object({
  //         text: z.string(),
  //       })
  //     )
  //     .query((opts) => {
  //       return {
  //         greeting: `hello ${opts.input.text}`,
  //       }
  //     }),
  // })

  testai: protectedProcedure.mutation(async () => {
    const openai = new OpenAI({
      baseURL: 'https://ai.liara.ir/api/68f4df502c2c5b1eef1a18fc/v1',
      apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    })
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',

      messages: [
        {
          role: 'user',
          content: 'Write a poem about AI in the style of Shakespeare.',
        },
      ],
    })
    console.log(response.choices[0].message.content)
    return response.choices[0].message.content
  }),
  geminiAi: protectedProcedure.mutation(async () => {
    const { text } = await generateText({
      model: google('gemini-2.5-flash'),
      prompt: 'hi.',
    })

    console.log(text)
    return text
  }),
  getUsers: baseProcedure.query(() => {
    return prisma.user.findMany()
  }),
  getWorkflows: protectedProcedure.query(() => {
    return prisma.workflow.findMany()
  }),
  // createWorkflow: protectedProcedure.mutation(() => {
  //   return prisma.workflow.create({
  //     data: {
  //       name: 'New Workflow',
  //     },
  //   })
  // }),
})
// export type definition of API
export type AppRouter = typeof appRouter

import { z } from 'zod'
import { baseProcedure, createTRPCRouter, protectedProcedure } from '../init'
import { prisma } from '@/lib/prisma'
import { google } from '@ai-sdk/google'
import { generateText } from 'ai'
import OpenAI from 'openai'
import { createOpenAI } from '@ai-sdk/openai'
import { createAnthropic } from '@ai-sdk/anthropic'
import { TRPCError } from '@trpc/server'
import { workflowsRouter } from '@/app/features/workflows/server/routers'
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
    // throw new TRPCError({ code: 'BAD_REQUEST', message: 'Sth went wrong' })
    const { text } = await generateText({
      model: google('gemini-2.5-flash'),
      system: 'You are a helpful assistant',
      prompt: 'whats 2+5?',
    })
    console.log(text)
    return text
  }),
  openAi: protectedProcedure.mutation(async () => {
    const openai = createOpenAI({
      // custom settings, e.g.
      headers: {
        'header-name': 'header-value',
      },
    })

    const { text } = await generateText({
      model: openai('gpt-3.5-turbo'),
      system: 'You are a helpful assistant',
      prompt: 'whats 2+5?',
    })

    console.log(text)
    return text
  }),
  anthropicAi: protectedProcedure.mutation(async () => {
    const anthropic = createAnthropic({
      // custom settings
    })
    const { text } = await generateText({
      model: anthropic('claude-3-haiku-20240307'),
      system: 'You are a helpful assistant',
      prompt: 'whats 2+5?',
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
  workflows: workflowsRouter,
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

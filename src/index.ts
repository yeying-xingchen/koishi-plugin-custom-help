import { Context, Schema } from 'koishi'

export const name = 'custom-help'

export interface Config {
  content?: string
}

export const Config: Schema<Config> = Schema.object({
  /** type: Schema.union([
    Schema.const('text').description('文字'),
    Schema.const('image').description('图片'),
  ]).role('radio').description("当用户触发help指令时，发送的内容的类型"),
  **/
  content: Schema.string().description("当用户触发help指令时，发送的内容")
})

export function apply(ctx: Context, config: Config) {
  ctx.command('help')
  .action((_) => config.content)
}

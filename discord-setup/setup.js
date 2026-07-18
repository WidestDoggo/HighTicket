// Provisions The Closing Room Discord server from structure.json.
// Idempotent: roles and channels that already exist (matched by name) are
// skipped, so it is safe to re-run after editing structure.json.
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import {
  ChannelType,
  Client,
  Events,
  GatewayIntentBits,
  PermissionFlagsBits,
} from 'discord.js'

const { DISCORD_TOKEN, GUILD_ID } = process.env
if (!DISCORD_TOKEN || !GUILD_ID) {
  console.error(
    'Missing config. Copy .env.example to .env and fill in DISCORD_TOKEN and GUILD_ID.',
  )
  process.exit(1)
}

const structure = JSON.parse(
  readFileSync(new URL('./structure.json', import.meta.url), 'utf8'),
)

const CHANNEL_TYPES = {
  text: ChannelType.GuildText,
  voice: ChannelType.GuildVoice,
}

function buildOverwrites(spec, guild, roleMap) {
  const visibleTo = spec.visibleTo ?? []
  const overwrites = []

  if (visibleTo.includes('@everyone')) {
    // Public channel: everyone sees it; lock posting down if postableBy is set.
    if (spec.postableBy) {
      overwrites.push({
        id: guild.roles.everyone.id,
        deny: [PermissionFlagsBits.SendMessages],
      })
    }
  } else {
    overwrites.push({
      id: guild.roles.everyone.id,
      deny: [PermissionFlagsBits.ViewChannel],
    })
  }

  for (const roleName of visibleTo) {
    if (roleName === '@everyone') continue
    const allow = [PermissionFlagsBits.ViewChannel]
    const deny = []
    if (spec.postableBy && !spec.postableBy.includes(roleName)) {
      deny.push(PermissionFlagsBits.SendMessages)
    }
    overwrites.push({ id: roleMap.get(roleName).id, allow, deny })
  }

  for (const roleName of spec.postableBy ?? []) {
    const existing = overwrites.find((o) => o.id === roleMap.get(roleName).id)
    if (existing) {
      existing.allow = [...(existing.allow ?? []), PermissionFlagsBits.SendMessages]
    } else {
      overwrites.push({
        id: roleMap.get(roleName).id,
        allow: [PermissionFlagsBits.SendMessages],
      })
    }
  }

  return overwrites
}

async function provision(guild) {
  await guild.roles.fetch()
  await guild.channels.fetch()

  // Roles
  const roleMap = new Map()
  for (const spec of structure.roles) {
    let role = guild.roles.cache.find((r) => r.name === spec.name)
    if (role) {
      console.log(`= role exists:    ${spec.name}`)
    } else {
      role = await guild.roles.create({
        name: spec.name,
        color: spec.color,
        hoist: spec.hoist ?? false,
        mentionable: spec.mentionable ?? false,
        reason: 'Closing Room provisioning script',
      })
      console.log(`+ role created:   ${spec.name}`)
    }
    roleMap.set(spec.name, role)
  }

  // Validate structure references before touching channels
  for (const cat of structure.categories) {
    for (const ch of cat.channels) {
      for (const name of [...(ch.visibleTo ?? []), ...(ch.postableBy ?? [])]) {
        if (name !== '@everyone' && !roleMap.has(name)) {
          throw new Error(`Channel "${ch.name}" references unknown role "${name}"`)
        }
      }
    }
  }

  // Categories and channels
  for (const cat of structure.categories) {
    let category = guild.channels.cache.find(
      (c) => c.type === ChannelType.GuildCategory && c.name === cat.name,
    )
    if (category) {
      console.log(`= category exists: ${cat.name}`)
    } else {
      category = await guild.channels.create({
        name: cat.name,
        type: ChannelType.GuildCategory,
        reason: 'Closing Room provisioning script',
      })
      console.log(`+ category created: ${cat.name}`)
    }

    for (const ch of cat.channels) {
      const type = CHANNEL_TYPES[ch.type]
      if (type === undefined) {
        throw new Error(`Channel "${ch.name}" has unknown type "${ch.type}"`)
      }
      const existing = guild.channels.cache.find(
        (c) => c.parentId === category.id && c.type === type &&
          c.name.toLowerCase() === ch.name.toLowerCase().replace(/\s+/g, ch.type === 'text' ? '-' : ' '),
      )
      if (existing) {
        console.log(`  = channel exists: #${existing.name}`)
        continue
      }
      const created = await guild.channels.create({
        name: ch.name,
        type,
        parent: category.id,
        topic: ch.type === 'text' ? ch.topic : undefined,
        permissionOverwrites: buildOverwrites(ch, guild, roleMap),
        reason: 'Closing Room provisioning script',
      })
      console.log(`  + channel created: #${created.name} (${ch.type})`)
    }
  }

  console.log('\nDone. Review the server, then hook Whop up to assign the Member and Lifetime roles.')
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] })

client.once(Events.ClientReady, async () => {
  try {
    const guild = await client.guilds.fetch(GUILD_ID)
    console.log(`Provisioning "${guild.name}"...\n`)
    await provision(guild)
  } catch (err) {
    console.error('Provisioning failed:', err.message)
    process.exitCode = 1
  } finally {
    client.destroy()
  }
})

client.login(DISCORD_TOKEN)

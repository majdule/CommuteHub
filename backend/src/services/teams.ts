interface TeamsNotification {
  userId: string
  message: string
  actionUrl?: string
}

interface OOOStatus {
  isOutOfOffice: boolean
  startDate?: string
  endDate?: string
}

const queue: TeamsNotification[] = []
let processing = false
const oooCache = new Map<string, OOOStatus>()

export async function sendTeamsDM(notification: TeamsNotification) {
  queue.push(notification)
  await processQueue()
}

export async function checkOOOStatus(userId: string): Promise<OOOStatus> {
  const cached = oooCache.get(userId)
  if (cached) return cached

  const status: OOOStatus = {
    isOutOfOffice: false,
  }

  try {
    const response = await fetch(
      `https://graph.microsoft.com/v1.0/users/${userId}/mailboxSettings/automaticReplies`,
      {
        headers: {
          Authorization: `Bearer ${process.env.MS_GRAPH_TOKEN || ''}`,
          'Content-Type': 'application/json',
        },
      },
    )

    if (response.ok) {
      const data = await response.json()
      if (data.automaticRepliesSetting?.status === 'scheduled') {
        status.isOutOfOffice = true
        status.startDate = data.automaticRepliesSetting?.scheduledStartDateTime?.dateTime
        status.endDate = data.automaticRepliesSetting?.scheduledEndDateTime?.dateTime
      }
    }
  } catch {
    console.warn('Failed to check OOO status via Graph API, proceeding without')
  }

  oooCache.set(userId, status)
  setTimeout(() => oooCache.delete(userId), 5 * 60 * 1000)

  return status
}

export function autoPauseMatching(userId: string, oooStatus: OOOStatus): boolean {
  return oooStatus.isOutOfOffice
}

async function processQueue() {
  if (processing) return
  processing = true

  while (queue.length > 0) {
    const notification = queue.shift()!
    try {
      console.log(`[Teams DM] User ${notification.userId}: ${notification.message}`)
      await new Promise((r) => setTimeout(r, 500))
    } catch (err) {
      console.error('Teams notification failed, requeueing:', err)
      await new Promise((r) => setTimeout(r, 2000))
      queue.unshift(notification)
      processing = false
      return
    }
  }

  processing = false
}

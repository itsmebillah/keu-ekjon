'use client'

import toast from 'react-hot-toast'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import AuroraBackground from '@/components/animations/AuroraBackground'
import FloatingStars from '@/components/animations/FloatingStars'
import Header from '@/components/layout/Header'

export default function ComposePage() {

  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState('')

  const [selectedVibe, setSelectedVibe] =
    useState('মনের কথা')

  const [loading, setLoading] =
    useState(false)

  const [sent, setSent] =
    useState<string | boolean>(false)

  // LOAD DRAFT

  useEffect(() => {

    const draft =
      localStorage.getItem('message_draft')

    if (draft) {

      const {
        message: savedMsg,
        vibe: savedVibe,
        recipient: savedRecipient
      } = JSON.parse(draft)

      if (savedMsg)
        setMessage(savedMsg)

      if (savedVibe)
        setSelectedVibe(savedVibe)

      if (savedRecipient)
        setRecipient(savedRecipient)
    }

  }, [])

  // SAVE DRAFT

  useEffect(() => {

    localStorage.setItem(
      'message_draft',

      JSON.stringify({
        message,
        vibe: selectedVibe,
        recipient
      })
    )

  }, [message, selectedVibe, recipient])

  // CTRL + ENTER SEND

  useEffect(() => {

    const handleKeyDown = (
      e: any
    ) => {

      if (
        (e.ctrlKey || e.metaKey) &&
        e.key === 'Enter'
      ) {

        const fakeEvent = {
          preventDefault: () => {},
        } as React.FormEvent

        handleSubmit(fakeEvent)
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    )

    return () =>
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )

  }, [message, recipient])

  // SUBMIT

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault()

    if (!recipient.trim()) {

      toast.error(
        'কার কাছে পাঠাবেন লিখুন 😄'
      )

      return
    }

    if (!message.trim()) {

      toast.error(
        'একটি কথা লিখুন 😄'
      )

      return
    }

    if (message.length < 10) {

      toast.error(
        'কমপক্ষে ১০ অক্ষর লিখুন 😄'
      )

      return
    }

    try {

      setLoading(true)

      const response = await fetch(
        '/api/messages/send',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            recipient,
            message,
            vibe: selectedVibe
          }),
        }
      )

      const data =
        await response.json()

      if (data.success) {

        setSent(data.token)

        toast.success(
          'বার্তা পাঠানো হয়েছে 🌙'
        )

        localStorage.removeItem(
          'message_draft'
        )

        setRecipient('')
        setMessage('')

      } else {

        toast.error(
          data.error || 'Failed'
        )
      }

    } catch (error) {

      toast.error(
        'Something went wrong'
      )

    } finally {

      setLoading(false)
    }
  }

  // SUCCESS SCREEN

  if (sent) {

    return (

      <main className="
        relative
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        overflow-hidden
      ">

        <AuroraBackground />
        <FloatingStars />
        <Header />

        <AnimatePresence>

          <motion.div

            initial={{
              opacity: 0,
              scale: 0.9
            }}

            animate={{
              opacity: 1,
              scale: 1
            }}

            className="
              glass
              rounded-3xl
              p-10
              text-center
              max-w-xl
              w-full
              relative
              z-10
            "
          >

            <div className="
              text-6xl
              mb-6
            ">
              🌙
            </div>

            <h1 className="
              text-4xl
              font-bold
              gradient-text
              mb-4
            ">
              বার্তা পৌঁছে গেছে
            </h1>

            <p className="
              text-gray-300
              leading-relaxed
              mb-8
            ">
              কেউ একজন এখন
              আপনার কথাটি পাবে।
            </p>

            {/* LINK CARD */}

            <div className="
              w-full
              max-w-md
              mx-auto
            ">

              <div className="
                glass
                rounded-2xl
                p-5
                border
                border-white/10
              ">

                <p className="
                  text-xs
                  uppercase
                  tracking-[3px]
                  text-gray-400
                  mb-4
                ">
                  Private Link
                </p>

                <div className="
                  flex
                  items-center
                  justify-between
                  gap-3
                  bg-black/20
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-3
                ">

                  <span className="
                    text-sm
                    text-purple-200
                    truncate
                  ">
                    /message/{sent}
                  </span>

                  <button

                    onClick={() => {

                      navigator.clipboard.writeText(
                        `${window.location.origin}/message/${sent}`
                      )

                      toast.success(
                        'Link copied 😄'
                      )
                    }}

                    className="
                      shrink-0
                      px-4
                      py-2
                      rounded-lg
                      text-sm
                      font-medium
                      bg-gradient-to-r
                      from-purple-500
                      to-pink-500
                    "
                  >
                    Copy
                  </button>

                </div>

                <p className="
                  text-xs
                  text-gray-500
                  mt-3
                ">
                  এই private link শুধুমাত্র
                  যাকে পাঠাবেন সে দেখতে পারবে।
                </p>

              </div>

            </div>

            <button

              onClick={() =>
                setSent(false)
              }

              className="
                mt-8
                px-8
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-purple-500
                to-pink-500
              "
            >
              আরেকটি কথা লিখুন
            </button>

          </motion.div>

        </AnimatePresence>

      </main>
    )
  }

  // MAIN FORM

  return (

    <main className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      py-20
      overflow-hidden
    ">

      <AuroraBackground />
      <FloatingStars />
      <Header />

      <motion.div

        initial={{
          opacity: 0,
          y: 20
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        className="
          w-full
          max-w-10xl
          mx-auto
          glass
          rounded-3xl
          p-8
          relative
          z-10
        "
      >

        <div className="
          text-center
          mb-8
        ">

          <h1 className="
            text-4xl
            font-bold
            gradient-text
            mb-3
          ">
            একটি কথা লিখুন
          </h1>

          <p className="text-gray-400">
            আপনার পরিচয় গোপন থাকবে 🎭
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* RECIPIENT */}

          <div>

            <label className="
              block
              mb-2
              text-sm
              text-gray-300
            ">
              যার কাছে পাঠাতে চান
            </label>

            <input

              type="text"

              value={recipient}

              onChange={(e) =>
                setRecipient(
                  e.target.value
                )
              }

              placeholder="
                Email বা username
              "

              className="
                w-full
                px-5
                py-3
                rounded-xl
                bg-white/5
                border
                border-white/10
                outline-none
              "

              required
            />

          </div>

          {/* VIBE */}

          <div>

            <label className="
              block
              mb-3
              text-sm
              text-gray-300
            ">
              এটা কেমন ধরনের কথা?
            </label>

            <div className="
  flex
  flex-wrap
  gap-3
  mb-6
">

  {
    [
      '🌙 না বলা কথা',
      '💔 মনের কথা',
      '✨ Late night thought',
      '🫣 confession',
      '🥀 হারিয়ে যাওয়া মানুষ',
    ].map((vibe) => (

      <button

        key={vibe}

        onClick={() =>
          setSelectedVibe(vibe)
        }

        className={`
          px-4
          py-2
          rounded-2xl
          border
          text-sm
          transition

          ${
            selectedVibe === vibe

            ? `
              border-pink-500
              bg-pink-500/10
              text-pink-300
            `

            : `
              border-white/10
              bg-white/[0.03]
              text-gray-300
            `
          }
        `}
      >

        {vibe}

      </button>
    ))
  }

</div>

          </div>

          {/* MESSAGE */}

          <div>

            <label className="
              block
              mb-2
              text-sm
              text-gray-300
            ">
              আপনার কথা
            </label>

            <textarea

              rows={7}

              value={message}

              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }

              placeholder="
                যা বলতে চেয়েও বলতে পারেননি...
              "

              className="
                w-full
                px-5
                py-4
                rounded-xl
                bg-white/5
                border
                border-white/10
                outline-none
                resize-none
              "

              required
            />

            <div className="
              flex
              justify-between
              mt-2
              text-xs
              text-gray-500
            ">

              <span>
                {message.length} অক্ষর
              </span>

              {message.length < 10 &&
                message.length > 0 && (

                <span className="
                  text-amber-500
                ">
                  কমপক্ষে ১০ অক্ষর লাগবে
                </span>
              )}

            </div>

          </div>

          {/* SUBMIT */}

          <motion.button

            whileHover={{
              scale: 1.02
            }}

            whileTap={{
              scale: 0.98
            }}

            disabled={
              loading ||
              message.length < 10
            }

            className="
              w-full
              py-4
              rounded-xl
              bg-gradient-to-r
              from-purple-500
              to-pink-500
              font-semibold
            "
          >

            {loading
              ? 'পাঠানো হচ্ছে...'
              : 'পাঠিয়ে দিন'}

          </motion.button>

        </form>

      </motion.div>

    </main>
  )
}
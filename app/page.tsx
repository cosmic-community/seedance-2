import Header from '@/components/Header'
import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import UseCases from '@/components/UseCases'
import CtaBand from '@/components/CtaBand'
import Footer from '@/components/Footer'
import { getFeatures, getSiteContent } from '@/lib/cosmic'

const GUIDE_HTML = "<h2>A closer guide to Seedance 2</h2>\n<p><a style=\"text-decoration:underline\" href=\"https://www.seedance2.net/\">Seedance 2</a> runs entirely in the browser and keeps several Seedance models on one credit balance. The sections below go through what the main model does, which other models are included and how to plan a good first video.</p>\n<h2>How Seedance 2.5 works</h2>\n<p>Seedance 2.5 is the newest model on Seedance 2, and its most useful trait is the length of one uninterrupted take. It renders one continuous take of 4 to 30 seconds per generation, so a whole scene can play out without stitched cuts. Output goes up to 1080p, with 480p and 720p available when you want a quicker or cheaper draft. You can pick the aspect ratio, including 16:9 for landscape, 9:16 for Reels, TikTok and Shorts, and 1:1 for square posts.</p>\n<p>Sound is generated together with the picture. Dialogue, music and sound effects come out of the same generation and stay in sync with the action, which saves a separate audio pass for many short clips. If you plan to add your own soundtrack, you can turn audio off.</p>\n<p>The second big feature is references. A single request can include up to 50 references: up to 30 images, 10 video clips and 10 audio clips. Images fix how a character, product or location looks; a video clip can set the camera path or the blocking of a scene; an audio clip can set the voice, the beat or the mood. Because the references travel with the prompt, faces, outfits and props tend to stay consistent across camera moves, so a character still looks like itself at the end of a 30-second take.</p>\n<p>Seedance 2.5 can also work on video you already have. You can edit a clip (change the setting, swap the camera move) or extend it, for example adding several seconds so the action continues while the look and the performance stay the same.</p>\n<h2>The wider model lineup</h2>\n<p>The same account and credit balance also cover the other Seedance models listed on the site: Seedance 2.5 Flash, Seedance 2.0, Seedance 2.0 Fast and Seedance 2 Mini. Seedance 2.0 makes dependable clips of 4 to 15 seconds at up to 1080p, accepts up to 9 images, 3 videos and 3 audio clips as references, and supports a first and last frame from two images. The faster and smaller models are useful for drafts and tests, before you spend more credits on a long Seedance 2.5 take. The generator shows the credit cost for your settings before you press Generate, so you can compare options first.</p>\n<h2>Where it helps most</h2>\n<ul><li><strong>Product ads and marketing.</strong> Show a product from several angles with the same packaging in every frame, using product photos as references.</li><li><strong>Social media videos.</strong> Vertical 9:16 clips for Reels, TikTok and Shorts, with sound from the first frame.</li><li><strong>Short films and storytelling.</strong> Hold one scene for up to 30 seconds, then extend it into the next beat.</li><li><strong>Music and dance videos.</strong> Upload a track as an audio reference and time the movement to it.</li></ul>\n<p>Other uses mentioned on the site include film pre-visualization from a storyboard frame or rough 3D pass, education scenes, design visualization and sound-led ASMR clips.</p>\n<h2>Your first session</h2>\n<p>Signing up is free and does not ask for a credit card. New accounts receive free starter credits, enough to try a short clip and see how the models respond to your prompts. When you need more, the site offers monthly and yearly plans and credit packs; check the pricing page for the current numbers rather than relying on older figures.</p>\n<p>The basic flow has three steps:</p>\n<ol><li>Choose Text to Video, Image to Video or Reference to Video, and add your prompt, image or references.</li><li>Describe what happens and how the camera moves, then set the length (4 to 30 seconds on Seedance 2.5), resolution, aspect ratio and audio.</li><li>Generate, watch the result, download it, or send it back to extend the action or edit the scene.</li></ol>\n<h2>Planning a 30-second one-take video, beat by beat</h2>\n<p>A 30-second single take behaves differently from a sequence of short clips. There are no cuts to hide a weak moment, so it pays to plan the whole take before you write the prompt.</p>\n<p><strong>Start with one sentence.</strong> Write what the viewer should understand by the end, for example \"a ceramic mug goes from the kiln to a morning coffee table.\" If you cannot say it in one sentence, the scene is probably two videos.</p>\n<p><strong>Split the take into beats.</strong> Three or four beats work well for 30 seconds: an opening of about 5 seconds that sets the place, two middle beats of 8 to 10 seconds where something changes, and a closing beat of about 5 seconds that lands on a clear final frame. Write the beats in order in your prompt, using simple time words such as \"first\", \"then\", \"finally\".</p>\n<p><strong>Give the camera one path.</strong> Describe a single continuous move: a slow push-in, a tracking shot at subject height, an orbit that ends on a front view, or a crane up that reveals the whole street. Changing direction several times in one take often looks unsteady.</p>\n<p><strong>Fix the look with references.</strong> Add one or two images of the main character or product, and one of the location if it matters. Refer to them by name in the prompt (for example @Image1) so the model knows which reference is which.</p>\n<p><strong>Write the sound into the prompt.</strong> List the sounds in the order they should happen: ambient sound first, then specific effects, then any line of dialogue in quotes. Keep dialogue short; one or two sentences fit comfortably in 30 seconds.</p>\n<p><strong>Draft cheap, then go long.</strong> Test the opening beat as a short 480p clip on a faster model. When the look and motion are right, generate the full 30-second take at 1080p on Seedance 2.5. If the ending needs more time, extend the clip instead of starting over.</p>"

export default async function HomePage() {
  const [content, features] = await Promise.all([getSiteContent(), getFeatures()])

  return (
    <>
      {content.id && (
        <meta
          name="cosmic-context"
          content={JSON.stringify({ object_id: content.id, object_type: 'site-settings' })}
        />
      )}
      <Header siteName={content.siteName} ctaLabel={content.ctaLabel} ctaUrl={content.ctaUrl} />
      <main id="main">
        <Hero
          headline={content.heroHeadline}
          subheadline={content.heroSubheadline}
          imageUrl={content.heroImageUrl}
          ctaLabel={content.ctaLabel}
          ctaUrl={content.ctaUrl}
          signupNote={content.signupNote}
        />
        <FeaturesGrid features={features} />
        <UseCases useCases={content.useCases} />
        <section className="mx-auto max-w-3xl px-6 py-16 text-left leading-relaxed [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-4 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_li]:mb-2" dangerouslySetInnerHTML={{ __html: GUIDE_HTML }} />
        <CtaBand
          headline={content.heroHeadline}
          ctaLabel={content.ctaLabel}
          ctaUrl={content.ctaUrl}
          signupNote={content.signupNote}
        />
      </main>
      <Footer siteName={content.siteName} footerNote={content.footerNote} />
    </>
  )
}
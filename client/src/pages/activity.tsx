import { useRoute, Link } from "wouter";
import { ArrowLeft, ExternalLink, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import learnAboutImg from "@assets/LEARN ABOUT AI_1759436783293.png";
import learnWithImg from "@assets/LEARN WITH AI_1759436783294.png";
import createWithImg from "@assets/CREATE WITH AI_1759436788244.png";
import critiqueImg from "@assets/CRITIQUE AI_1759436788246.png";
import researchWithImg from "@assets/RESEARCH WITH AI_1759436798595.png";
import shapeImg from "@assets/SHAPE AI_1759436798603.png";
import teachWithImg from "@assets/TEACH ABOUT AI_1759436816856.png";
import teachAboutImg from "@assets/TEACH ABOUT AI_1759437022456.png";

const critiqueActivities = [
  {
    name: "AI Impacts and Risks Evaluation",
    url: "https://docs.google.com/presentation/d/192lL3EfCJngY2Hx7DVbzzx4RaUiAVCbIxWBecMRyfm4/edit?usp=sharing",
    description: "Critically evaluate the real-world impacts and risks of AI by examining short vignettes that illustrate different ethical or practical challenges! Working with the mentor (or your friend(s)), sort these scenarios into categories of risk, discuss why certain risks feel more urgent, and reflect on how perspectives differ between teachers, students, and other stakeholders. The goal is to build shared awareness of AI's potential harms, surface underlying assumptions, and strengthen participants' ability to reason thoughtfully about AI in educational contexts."
  },
  {
    name: "Responsible AI Use Spectrum",
    url: "https://docs.google.com/presentation/d/122QmRpHKWxZkuaA_juBo0KpHv-VCPTC-iWAluhCU4tk/edit?usp=sharing",
    description: "Explore your own stance on responsible AI use in learning. You'll work with the mentor (or your friend) to evaluate a range of academic tasks and decide how comfortable you'd feel if a student used AI to complete each one—placing them along a spectrum from \"totally fine\" to \"crosses a line.\" Through individual reflection and group discussion, you'll surface the values and assumptions behind your judgments and compare how your perspectives align or differ from others, helping you develop a clearer and more intentional view of what responsible AI use means in educational contexts."
  }
];

const critiqueResources = [
  {
    name: "Guide to AI Ethics Literacy",
    url: "https://www.scu.edu/ethics/focus-areas/internet-ethics/resources/guide-to-ai-ethics-literacy/",
    description: "This guide presents a curated set of topics and resources aimed at building AI ethics literacy. It outlines key issue areas (such as bias, transparency, labor, privacy, and environmental impact) and provides articles, case studies, and videos to help developers, educators, students and users consider not just how AI works, but how it shapes society and who it affects."
  },
  {
    name: "Enabled Emissions Campaign",
    url: "https://www.enabledemissions.com/",
    description: "The Enabled Emissions Campaign highlights the additional greenhouse-gas emissions enabled by digital technologies—such as AI systems, cloud computing, and IoT—that facilitate or expand fossil-fuel production and energy-intensive processes. The website argues that while these technologies are often celebrated for efficiency gains, they can simultaneously unlock new sources of emissions by making previously unfeasible industrial or resource activities commercially viable."
  },
  {
    name: "The Glaze Project",
    url: "https://glaze.cs.uchicago.edu/aboutus.html",
    description: "The Glaze Project is a research initiative that develops technical tools (such as Glaze, Nightshade, and WebGlaze) designed to protect human artists from unauthorized uses of generative-AI — particularly style mimicry and training on scraped creative assets. The goal is to help preserve human creative agency by giving artists free, no-profit tools to disrupt AI models' ability to replicate their unique styles and to advocate for stronger protections of creative work in the age of large-scale AI."
  },
  {
    name: "Cara Platform",
    url: "https://cara.app/about",
    description: "Cara is a social-media and art-portfolio platform built by artists, for artists, designed to prioritize human-creators by filtering out generative-AI artwork, preventing non-consensual scraping of creative work for training AI models, and providing a space for genuine artist-to-client and peer-to-peer connection."
  }
];

const learnAboutResources = [
  {
    name: "The Guardian – How AI Chatbots Work",
    url: "https://www.theguardian.com/technology/ng-interactive/2023/nov/01/how-ai-chatbots-like-chatgpt-or-bard-work-visual-explainer",
    description: "The Guardian – \"How AI chatbots like ChatGPT or Bard work – visual explainer\": Breaks down how large-language models (LLMs) power chatbots by converting words into high-dimensional vectors, using transformer architectures and attention mechanisms to predict what comes next in a sequence of text."
  },
  {
    name: "Anthropic AI Fluency Framework Foundations",
    url: "https://anthropic.skilljar.com/ai-fluency-framework-foundations",
    description: "Free online course by Anthropic (Provider of Claude) that introduces the \"AI Fluency Framework\" (Delegation, Description, Discernment, Diligence) to help users collaborate with generative AI safely, efficiently, and ethically."
  },
  {
    name: "OpenAI Academy",
    url: "https://academy.openai.com/",
    description: "OpenAI Academy is a free, online + in-person educational initiative designed to provide learners, including educators, students, job-seekers, nonprofit leaders, and small business owners, with AI-literacy content, workshops, and community support, ranging from foundational concepts to more advanced integration for engineers."
  },
  {
    name: "DeepLearning.AI",
    url: "https://www.deeplearning.ai/",
    description: "Explore courses from deeplearning.ai - it provides wide free resources from pioneering AI researchers, ranging from introductory AI materials to advanced AI building mechanisms."
  }
];

const teachAboutResources = [
  {
    name: "CRAFT by Stanford",
    url: "https://craft.stanford.edu/resources/",
    description: "CRAFT (Classroom‑Ready Resources About AI For Teaching) initiative by Stanford is a freely-available collection of AI-literacy lesson plans and professional development resources designed for high-school (and beyond) teachers across all disciplines to help students explore, critique, and understand artificial intelligence."
  },
  {
    name: "Common Sense Education – AI Literacy Lessons",
    url: "https://www.commonsense.org/education/collections/ai-literacy-lessons-for-grades-6-12",
    description: "Common Sense Education – AI Literacy Lessons for Grades 6–12 provides a set of quick, ready-to-use lesson plans that help middle and high school students think critically about AI, its applications, and its ethical implications."
  },
  {
    name: "Experience AI",
    url: "https://experience-ai.org/en/units",
    description: "It provides a free, ready-to-use suite of lesson plans, slide decks, worksheets, simulations and hands-on project materials developed for students ages 11-14, covering topics like \"Foundations of AI\" and \"AI Safety\" and produced by Raspberry Pi Foundation and DeepMind."
  },
  {
    name: "Stanford AIMES",
    url: "https://ctl.stanford.edu/aimes",
    description: "Initiative by the Stanford Center for Teaching and Learning providing resources, discussions and consultation to help instructors integrate generative AI into teaching and learning, focusing on ethical, pedagogical, disciplinary and practical dimensions."
  },
  {
    name: "Anthropic AI Fluency for Educators",
    url: "https://anthropic.skilljar.com/ai-fluency-for-educators",
    description: "Professional training program that teaches faculty, instructional designers, and educational leaders how to apply a structured \"4-D\" framework (Delegation, Description, Discernment, Diligence) to integrate AI into teaching practice and curriculum design."
  },
  {
    name: "ChatGPT Foundations for K‑12 Educators",
    url: "https://www.commonsense.org/education/training/chatgpt-k12-foundations",
    description: "Common Sense Education's \"ChatGPT Foundations for K‑12 Educators\" is a free, one-hour, eight-lesson professional development module designed for K–12 teachers that introduces foundational concepts of AI and generative tools, and guides educators on how to use them safely, ethically, and effectively in the classroom."
  },
  {
    name: "AI Pedagogy Initiative",
    url: "https://aipedagogy.org/",
    description: "The website (AI Pedagogy Initiative) is a hub for researchers and educators exploring how to thoughtfully integrate artificial intelligence into teaching and learning."
  }
];

const activityData: Record<string, { title: string; colorClass: string; imagePath: string; description: string }> = {
  "learn-about-ai": {
    title: "LEARN ABOUT AI",
    colorClass: "activity-learn-about",
    imagePath: learnAboutImg,
    description: "Explore the fundamentals of artificial intelligence and understand how it works.",
  },
  "learn-with-ai": {
    title: "LEARN WITH AI",
    colorClass: "activity-learn-with",
    imagePath: learnWithImg,
    description: "Use AI as your learning companion to enhance your educational journey.",
  },
  "teach-with-ai": {
    title: "TEACH WITH AI",
    colorClass: "activity-teach-with",
    imagePath: teachWithImg,
    description: "Leverage AI tools to create engaging lessons and support your teaching.",
  },
  "teach-about-ai": {
    title: "TEACH ABOUT AI",
    colorClass: "activity-teach-about",
    imagePath: teachAboutImg,
    description: "Educate others about artificial intelligence and its impact on society.",
  },
  "critique-ai": {
    title: "CRITIQUE AI",
    colorClass: "activity-critique",
    imagePath: critiqueImg,
    description: "Think critically about AI systems, their limitations, and ethical implications.",
  },
  "create-with-ai": {
    title: "CREATE WITH AI",
    colorClass: "activity-create",
    imagePath: createWithImg,
    description: "Use AI as a creative tool to bring your artistic visions to life.",
  },
  "shape-ai": {
    title: "SHAPE AI",
    colorClass: "activity-shape",
    imagePath: shapeImg,
    description: "Participate in shaping the future of AI through feedback and collaboration.",
  },
  "research-with-ai": {
    title: "RESEARCH WITH AI",
    colorClass: "activity-research",
    imagePath: researchWithImg,
    description: "Conduct research and analysis with AI-powered tools and insights.",
  },
};

export default function Activity() {
  const [, params] = useRoute("/activity/:slug");
  const slug = params?.slug || "";
  const activity = activityData[slug];
  const [currentResource, setCurrentResource] = useState<{name: string; url: string; description: string} | null>(null);
  const [currentCritiqueItem, setCurrentCritiqueItem] = useState<{name: string; url: string; description: string} | null>(null);

  const getRandomResource = (resourceList: typeof teachAboutResources) => {
    const randomIndex = Math.floor(Math.random() * resourceList.length);
    setCurrentResource(resourceList[randomIndex]);
  };

  const getRandomActivity = () => {
    const randomIndex = Math.floor(Math.random() * critiqueActivities.length);
    setCurrentCritiqueItem(critiqueActivities[randomIndex]);
  };

  const getRandomCritiqueResource = () => {
    const randomIndex = Math.floor(Math.random() * critiqueResources.length);
    setCurrentCritiqueItem(critiqueResources[randomIndex]);
  };

  if (!activity) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Activity Not Found</h1>
          <Link href="/">
            <Button data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Check-In
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 md:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/">
          <Button 
            variant="ghost" 
            className="mb-8 hover-elevate"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Check-In
          </Button>
        </Link>

        <div 
          className={`rounded-3xl border-4 border-${activity.colorClass} bg-card p-8 md:p-12`}
          style={{
            borderColor: `hsl(var(--activity-${activity.colorClass}))`,
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        >
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 flex-shrink-0">
              <img 
                src={activity.imagePath} 
                alt={activity.title}
                className="w-full h-full object-contain"
              />
            </div>
            <h1 
              className="text-4xl md:text-5xl font-bold font-playful"
              style={{ color: `hsl(var(--activity-${activity.colorClass}))` }}
              data-testid="text-activity-title"
            >
              {activity.title}
            </h1>
          </div>

          <div className="space-y-6">
            <p className="text-xl text-muted-foreground" data-testid="text-activity-description">
              {activity.description}
            </p>

            {slug === "research-with-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      AI can support your research process in many ways. Below, we highlight three key applications that enhance your learning while maintaining academic integrity:
                    </p>
                    <ol className="list-decimal list-inside space-y-2 pl-4">
                      <li>Identifying relevant research papers</li>
                      <li>Exploring networks and relationships among studies</li>
                      <li>Summarizing and understanding connections between papers</li>
                    </ol>
                    <p className="font-semibold pt-2">A typical AI-assisted research workflow might look like this:</p>
                    <p>
                      Start with a tool like Perplexity to identify a core research paper central to your topic. Then, use Research Rabbit to expand your network of related papers and visualize how they connect. Once you have a collection of papers that interest you, upload them as "reference documents" into NotebookLM, where you can ask questions and generate summaries through a conversational interface.
                    </p>
                    <p>
                      Alternatively, you can use Deep Research features available in some commercial LLMs to automatically find relevant research papers, extract their main ideas, and generate a structured report that highlights how these works interrelate.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link href="/research-with-ai/research-rabbit">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-research-rabbit"
                    >
                      Research Rabbit
                    </Button>
                  </Link>

                  <Link href="/research-with-ai/commercial-ai-tools">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-commercial-ai"
                    >
                      Commercial AI Tools
                    </Button>
                  </Link>

                  <Link href="/research-with-ai/deep-research-tools">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-deep-research"
                    >
                      Deep Research Tools
                    </Button>
                  </Link>

                  <Link href="/research-with-ai/notebooklm">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-notebooklm-research"
                    >
                      NotebookLM
                    </Button>
                  </Link>
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : slug === "teach-with-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      Khanmigo and Magic School AI both offer a wide range of free tools that teachers can use to generate lesson plans and other classroom materials. Khanmigo integrates directly with Khan Academy's educational resources, providing strong curriculum alignment, while Magic School AI offers over three times as many tools as Khanmigo, giving teachers more flexibility and creative options. In contrast, Diffit provides a more limited set of tools but stands out by generating comprehensive lesson guides—including terminology lists, summaries, quizzes, and activity worksheets—available in multiple languages.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link href="/teach-with-ai/khanmigo">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-khanmigo"
                    >
                      Khanmigo
                    </Button>
                  </Link>

                  <Link href="/teach-with-ai/magicschool">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-magicschool"
                    >
                      Magic School AI
                    </Button>
                  </Link>

                  <Link href="/teach-with-ai/diffit">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-diffit"
                    >
                      Diffit
                    </Button>
                  </Link>
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : slug === "learn-with-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      Explore different "study modes" across AI learning platforms to understand each tool's unique strengths and limitations.
                    </p>
                    <p>
                      Tools like ChatGPT, Gemini, Perplexity, and Claude offer interactive study modes that guide you through concepts step by step — helping you reflect, test understanding, and scaffold new knowledge. In contrast, NotebookLM focuses on resource-based learning: it can automatically generate complete study sets (e.g., summaries, key terms, and quizzes) from uploaded materials such as PDFs or Google Docs. Meanwhile, LearnAbout curates detailed explanations and summaries about any topic you want to explore.
                    </p>
                    <p>
                      To get the most out of these tools, try using the same prompts and learning topics across multiple platforms (including their regular chatbot modes). Compare how each tool structures explanations, handles examples, and engages you in the learning process - and reflect on which one best fits your personal learning style.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link href="/learn-with-ai/chatgpt">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-chatgpt"
                    >
                      ChatGPT (Study and learn)
                    </Button>
                  </Link>

                  <Link href="/learn-with-ai/perplexity">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-perplexity"
                    >
                      Perplexity (Study)
                    </Button>
                  </Link>

                  <Link href="/learn-with-ai/gemini">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-gemini"
                    >
                      Gemini (Guided Learning)
                    </Button>
                  </Link>

                  <Link href="/learn-with-ai/claude">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-claude"
                    >
                      Claude (Learn)
                    </Button>
                  </Link>

                  <Link href="/learn-with-ai/notebooklm">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-notebooklm"
                    >
                      NotebookLM (Study Guide)
                    </Button>
                  </Link>

                  <Link href="/learn-with-ai/learnabout">
                    <Button 
                      size="lg"
                      className="w-full hover-elevate active-elevate-2"
                      variant="outline"
                      data-testid="button-google-learn"
                    >
                      Google Learn About
                    </Button>
                  </Link>
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : slug === "learn-about-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      As AI becomes increasingly integrated into everyday life, it is important for learners of all backgrounds to understand how it works and how to engage with it responsibly. These resources help build foundational AI literacy — from understanding how chatbots and language models operate to exploring ethical frameworks and practical applications — enabling anyone to develop confidence and fluency in navigating the world of artificial intelligence.
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">Resource</h2>
                  <p className="text-muted-foreground mb-4">
                    Click the button below to get a random resource for learning about AI:
                  </p>
                  
                  <Button 
                    size="lg"
                    onClick={() => getRandomResource(learnAboutResources)}
                    className="hover-elevate active-elevate-2 mb-6"
                    data-testid="button-get-resource"
                  >
                    <Shuffle className="w-4 h-4 mr-2" />
                    Get Random Resource
                  </Button>

                  {currentResource && (
                    <div className="mt-6 p-6 bg-background/80 rounded-lg border-2 border-border">
                      <h3 className="text-xl font-bold mb-3 font-playful" data-testid="text-resource-name">
                        {currentResource.name}
                      </h3>
                      <p className="text-muted-foreground mb-4" data-testid="text-resource-description">
                        {currentResource.description}
                      </p>
                      <a 
                        href={currentResource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-lg text-primary hover:underline"
                        data-testid="link-resource"
                      >
                        Visit Resource
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : slug === "teach-about-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      A lot of AI tools are out there, where anyone, including young students, would have access to those tools. To make sure students are aware of things they should or shouldn't do with AIs, it is of utmost importance for teachers to be equipped with skills to teach students about AI.
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">Resource</h2>
                  <p className="text-muted-foreground mb-4">
                    Click the button below to get a random resource for teaching about AI:
                  </p>
                  
                  <Button 
                    size="lg"
                    onClick={() => getRandomResource(teachAboutResources)}
                    className="hover-elevate active-elevate-2 mb-6"
                    data-testid="button-get-resource"
                  >
                    <Shuffle className="w-4 h-4 mr-2" />
                    Get Random Resource
                  </Button>

                  {currentResource && (
                    <div className="mt-6 p-6 bg-background/80 rounded-lg border-2 border-border">
                      <h3 className="text-xl font-bold mb-3 font-playful" data-testid="text-resource-name">
                        {currentResource.name}
                      </h3>
                      <p className="text-muted-foreground mb-4" data-testid="text-resource-description">
                        {currentResource.description}
                      </p>
                      <a 
                        href={currentResource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-lg text-primary hover:underline"
                        data-testid="link-resource"
                      >
                        Visit Resource
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : slug === "critique-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      As AI becomes more deeply embedded in schools, workplaces, and creative industries, it is essential to develop the ability to evaluate not only what AI can do, but also the risks, trade-offs, and ethical implications that accompany its use. These activities and resources help learners build practical AI ethics literacy—by analyzing real-world risks, reflecting on responsible use in academic settings, and exploring issues such as bias, privacy, environmental impact, and the protection of human creativity—so they can engage with AI thoughtfully, critically, and responsibly.
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">Choose Your Path</h2>
                  <p className="text-muted-foreground mb-6">
                    Select whether you'd like to explore an interactive activity or dive into educational resources:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button 
                      size="lg"
                      onClick={getRandomActivity}
                      className="hover-elevate active-elevate-2 h-auto py-6"
                      data-testid="button-random-activity"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Shuffle className="w-6 h-6" />
                        <div>
                          <div className="font-bold text-lg">Activity</div>
                          <div className="text-sm font-normal opacity-90">
                            Interactive exercises to explore AI ethics
                          </div>
                        </div>
                      </div>
                    </Button>

                    <Button 
                      size="lg"
                      onClick={getRandomCritiqueResource}
                      className="hover-elevate active-elevate-2 h-auto py-6"
                      variant="outline"
                      data-testid="button-random-resource"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Shuffle className="w-6 h-6" />
                        <div>
                          <div className="font-bold text-lg">Resource</div>
                          <div className="text-sm font-normal opacity-90">
                            Educational materials on AI ethics
                          </div>
                        </div>
                      </div>
                    </Button>
                  </div>

                  {currentCritiqueItem && (
                    <div className="mt-6 p-6 bg-background/80 rounded-lg border-2 border-border">
                      <h3 className="text-xl font-bold mb-3 font-playful" data-testid="text-critique-name">
                        {currentCritiqueItem.name}
                      </h3>
                      <p className="text-muted-foreground mb-4" data-testid="text-critique-description">
                        {currentCritiqueItem.description}
                      </p>
                      <a 
                        href={currentCritiqueItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-lg text-primary hover:underline"
                        data-testid="link-critique"
                      >
                        Visit Link
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : slug === "create-with-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      In this activity, you'll explore how to turn your own ideas into working digital creations by using AI (Replit) to help you design, prototype, and refine small projects. You'll choose something that interests you, outline the core idea, and experiment with prompts that clearly communicate what you want to build.
                    </p>
                    <p>
                      As you iterate and debug, you'll see how your words can be transformed into functional code, and how sketching, revising, and problem-solving can help you shape your project. You're encouraged to explore freely, ask mentors for support, and use this time to discover how AI-assisted coding can unlock new creative possibilities.
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">Start Creating</h2>
                  <p className="text-muted-foreground mb-6">
                    Ready to bring your ideas to life? Click the button below to access the guided activity that will walk you through the creative process of building with AI.
                  </p>
                  
                  <a 
                    href="https://docs.google.com/presentation/d/1eCoRzg6stGst3fTKonzb7xpXuNVylFeo--Seqw_hoyU/edit?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-create-activity"
                  >
                    <Button 
                      size="lg"
                      className="hover-elevate active-elevate-2"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open Create with AI Activity
                    </Button>
                  </a>
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : slug === "shape-ai" ? (
              <div className="mt-8 space-y-6">
                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">General Idea</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      In this activity, you'll explore how to turn your own ideas into working digital creations by using AI (Replit) to help you design, prototype, and refine small projects. You'll choose something that interests you, outline the core idea, and experiment with prompts that clearly communicate what you want to build.
                    </p>
                    <p>
                      As you iterate and debug, you'll see how your words can be transformed into functional code, and how sketching, revising, and problem-solving can help you shape your project. You're encouraged to explore freely, ask mentors for support, and use this time to discover how AI-assisted coding can unlock new creative possibilities.
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">Start Shaping</h2>
                  <p className="text-muted-foreground mb-6">
                    Ready to shape the future of AI? Click the button below to access the guided activity that will walk you through the creative process of building with AI.
                  </p>
                  
                  <a 
                    href="https://docs.google.com/presentation/d/1eCoRzg6stGst3fTKonzb7xpXuNVylFeo--Seqw_hoyU/edit?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-shape-activity"
                  >
                    <Button 
                      size="lg"
                      className="hover-elevate active-elevate-2"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open Shape AI Activity
                    </Button>
                  </a>
                </div>

                <div className="mt-8">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-8 p-6 bg-background/50 rounded-xl">
                  <h2 className="text-2xl font-bold mb-4 font-playful">Ready to Start?</h2>
                  <p className="text-muted-foreground">
                    This is your space to explore and tinker! The activity content and interactive elements will be added here.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/">
                    <Button 
                      size="lg"
                      style={{ 
                        backgroundColor: `hsl(var(--activity-${activity.colorClass}))`,
                        color: 'white',
                      }}
                      className="hover-elevate active-elevate-2"
                      data-testid="button-try-another"
                    >
                      Try Another Activity
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

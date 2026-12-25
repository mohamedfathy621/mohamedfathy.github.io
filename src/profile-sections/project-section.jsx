function ProjectSection() {
  return (
    <div className="flex flex-col">
      <h1 className="text-base md:text-xl font-semibold mb-3">
        Clinical Trials EDC Software
      </h1>
      <h1 className="text-sm md:text-base  font-normal mb-8">
        Implemented frontend features and contributed to backend APIs,
        application logic, and unit tests for a clinical-trial EDC; built
        generalized dynamic questionnaires and surveys for protocol-driven data
        capture across study cycles and cohorts. The first protocol was
        successfully deployed and is currently used in the study.
      </h1>
      <h1 className="text-base md:text-xl font-semibold mb-3">
        Clinical Data Management Portal
      </h1>
      <h1 className="text-sm md:text-base font-normal mb-8">
        Implemented the complete frontend for a clinical and medical business
        data management portal covering patient data, transactional information,
        patient-prescriber workflows, payments, and patient orders. Implemented
        dynamic reporting and permission-based UI display; the portal is
        currently used by company employees to manage daily operations.
      </h1>
      <h1 className="text-base md:text-xl font-semibold mb-3">
        Clinical Prescription Payment Portal
      </h1>
      <h1 className="text-sm md:text-base font-normal mb-8">
        Built the frontend and contributed to backend APIs and business logic
        for patient prescription and medical-service payments; integrated
        Stripe, webhook-driven email workflows, and transactional HTML/CSS
        templates. Used by 100+ users daily.
      </h1>
      <div className="flex flex-row items-center mb-3">
        <h1 className="text-base md:text-xl font-semibold ">
          Hotel Management Portal
        </h1>
        <a
          href="https://mohamedfathy621.github.io/hotel-landing-mui/"
          className="ml-auto underline text-sm md:text-lg cursor-pointer font-semibold "
        >
          view
        </a>
      </div>

      <h1 className="text-sm md:text-base font-normal mb-8">
        Used agentic AI, specifically Claude Code, to build a complete hotel
        management portal. My backend architecture blueprints guided the back
        end, and my React component template kept the front end in my own style
        and design choices.
      </h1>
      <div className="flex flex-row items-center mb-3">
        <h1 className="text-base md:text-xl font-semibold ">
          AI Coding Assistant Dashboard
        </h1>
        <a
          href="https://github.com/mohamedfathy621/ai-assistant-dashboard"
          className="ml-auto underline text-sm md:text-lg cursor-pointer font-semibold "
        >
          view
        </a>
      </div>

      <h1 className="text-sm md:text-base font-normal mb-8">
        A Windows app that puts spec-driven AI development in one place. The
        agent turns your instructions into benchmarks, success metrics and
        implementation plans. It also handles versioning and tagging, to avoid
        waterfall programming or "one-shotting" projects, which I still consider
        an engineering anti-pattern. I intend to use it on several side projects
        and publish benchmarks and how it helped me organize my thoughts while
        coding.
      </h1>
      <div className="flex flex-row items-center mb-3">
        <h1 className="text-base md:text-xl font-semibold ">
          Private Video Streaming Platform
        </h1>
        <a
          href="https://github.com/mohamedfathy621/educational-streaming-platform"
          className="ml-auto underline text-sm md:text-lg cursor-pointer font-semibold "
        >
          view
        </a>
      </div>

      <h1 className="text-sm md:text-base font-normal mb-8">
        A private video platform for sharing videos with a private audience.
        Clients watch videos in an Android app, and the admin manages client
        accounts and the video library from an admin app on their own phone.
        Arabic and English are both supported.
      </h1>
    </div>
  );
}

export default ProjectSection;

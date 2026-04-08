import type { TestRunnerConfig } from '@storybook/test-runner';
import { getStoryContext } from '@storybook/test-runner';

const config: TestRunnerConfig = {
  async postVisit(page, context) {
    // Get the story context
    const storyContext = await getStoryContext(page, context);

    // Run a11y tests if the story has a11y parameters
    if (storyContext.parameters?.a11y) {
      const results = await page.evaluate(() => {
        // @ts-ignore
        return window.__axeResults__;
      });

      if (results?.violations?.length > 0) {
        console.warn(
          `Accessibility violations found in ${context.id}:`,
          results.violations
        );
      }
    }
  },
};

export default config;

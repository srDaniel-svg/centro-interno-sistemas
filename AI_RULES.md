### Tech Stack Overview

*   **React**: A JavaScript library for building user interfaces.
*   **TypeScript**: A typed superset of JavaScript that enhances code quality and maintainability.
*   **Tailwind CSS**: A utility-first CSS framework used for all styling.
*   **Vite**: The build tool and development server for the project.
*   **shadcn/ui**: A collection of accessible and customizable UI components built with Radix UI and Tailwind CSS.
*   **Radix UI**: A low-level UI component library providing unstyled, accessible primitives.
*   **Lucide React**: A library for customizable SVG icons.
*   **React Router**: Used for client-side routing and navigation within the application.

### Library Usage Rules

*   **UI Components**: Always prioritize `shadcn/ui` components for building user interfaces. If a specific component is not available, create a new component using `Radix UI` primitives and `Tailwind CSS`.
*   **Styling**: All styling must be implemented using `Tailwind CSS` classes. Avoid inline styles or custom CSS files.
*   **Icons**: Use `lucide-react` for all icons throughout the application.
*   **Routing**: `React Router` must be used for all application routing. All routes should be defined and managed within `src/App.tsx`.
*   **State Management**: For component-level or shared state, utilize React's built-in `useState` and `useContext` hooks. Avoid external state management libraries unless explicitly necessary for complex application states.
*   **New Components**: Every new component or hook must reside in its own dedicated file within `src/components/` or `src/hooks/` respectively. Components should be kept small and focused, ideally under 100 lines of code.
*   **File Structure**: Maintain the existing directory structure: `src/pages/` for main views and `src/components/` for reusable UI elements. Directory names must be all lower-case.
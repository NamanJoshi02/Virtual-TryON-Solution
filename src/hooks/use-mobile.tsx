/**
 * @fileoverview A custom React hook to determine if the application is being
 * viewed on a mobile device based on the screen width.
 */
import * as React from "react"

// Defines the breakpoint for what is considered a "mobile" screen width.
const MOBILE_BREAKPOINT = 768

/**
 * A hook that returns `true` if the current screen width is less than
 * the mobile breakpoint (768px), and `false` otherwise. It listens for
 * window resize events to provide a reactive boolean value.
 *
 * @returns {boolean} `true` if the viewport is mobile-sized, otherwise `false`.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    // Create a media query list object
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    
    // Function to update the state based on the media query match
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }

    // Add a listener for changes in the media query
    mql.addEventListener("change", onChange)
    
    // Set the initial state when the component mounts
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    
    // Clean up the event listener when the component unmounts
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}

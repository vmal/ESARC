/**
 * Text-roll hover label: the text slides up and an identical copy (CSS
 * generated, not in the DOM) slides in. Only on hover-capable fine pointers
 * and keyboard focus; place inside a link or button. See .roll in base.css.
 */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll-in" data-text={children}>
        {children}
      </span>
    </span>
  )
}

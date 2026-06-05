function buildCellClasses(cell) {
  const classes = ['pixel-cell', `pixel-cell--${cell.type}`]

  if (cell.type === 'ship') {
    classes.push(`ship-${cell.shipClass}`)
    classes.push(`ship-${cell.part}`)
    classes.push(`ship-${cell.orientation}`)
  }

  return classes.join(' ')
}

function PixelBoard({ title, hint, grid }) {
  return (
    <section className="pixel-board-card">
      <div className="pixel-board-card__copy">
        <p className="pixel-board-card__hint">{hint}</p>
        <h3>{title}</h3>
      </div>
      <div className="pixel-board" role="img" aria-label={title}>
        {grid.flatMap((row, rowIndex) =>
          row.map((cell, columnIndex) => (
            <span
              key={`${title}-${rowIndex}-${columnIndex}`}
              className={buildCellClasses(cell)}
            />
          )),
        )}
      </div>
    </section>
  )
}

export default PixelBoard

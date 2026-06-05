const legendItems = [
  { label: 'Fleet', type: 'ship' },
  { label: 'Hit', type: 'hit' },
  { label: 'Miss', type: 'miss' },
  { label: 'Water', type: 'water' },
]

function PixelBoardLegend() {
  return (
    <div className="board-legend">
      {legendItems.map((item) => (
        <div key={item.label} className="board-legend__item">
          <span className={`board-legend__swatch board-legend__swatch--${item.type}`} />
          <p>{item.label}</p>
        </div>
      ))}
    </div>
  )
}

export default PixelBoardLegend

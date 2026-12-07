const auctionDate = new Intl.DateTimeFormat('en-CA', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function formatAuctionDate(value: string) {
  return auctionDate.format(new Date(value))
}

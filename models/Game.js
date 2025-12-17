class Game {
  constructor(
    id,
    categoryIds,
    imageUrl,
    title,
    price,
    developer,
    publisher,
    releaseDate,
    description,
    discount
  ) {
    this.id = id;
    this.categoryIds = categoryIds;
    this.imageUrl = imageUrl;
    this.title = title;
    this.price = price;
    this.developer = developer;
    this.publisher = publisher;
    this.releaseDate = releaseDate;
    this.description = description;
    this.discount = discount;
  }
}
export default Game;

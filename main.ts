scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    game.over(false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.greenOuterEast0, function (sprite, location) {
    game.over(true)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.isHittingTile(CollisionDirection.Bottom)) {
        mySprite.vy = -200
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile7`, function (sprite, location) {
    game.over(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile4`, function (sprite, location) {
    game.over(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    game.over(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile5`, function (sprite, location) {
    game.over(false)
})
let projectile: Sprite = null
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . f f f f f . . f . . . . . 
    . . f b b b b b f f b f f . . . 
    . f b b b b b b b b b b b f . . 
    f 3 b b b b b b b b f b b b f . 
    f 3 b b b b b b b b b b b f . . 
    3 f b 3 3 f f f f 3 3 f f . 2 2 
    2 3 f f f 2 2 2 2 2 2 2 2 2 2 2 
    . 2 3 3 3 2 2 2 2 2 2 2 2 2 2 . 
    . . 2 2 2 2 2 2 2 2 2 2 2 . . . 
    . . . 1 1 . . . . . 1 1 . . . . 
    . . . 1 1 . . . . . 1 1 . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
scene.setBackgroundColor(3)
tiles.setTilemap(tilemap`level`)
mySprite.ay = 600
mySprite.vx = 100
scene.cameraFollowSprite(mySprite)
game.onUpdateInterval(100, function () {
    projectile = sprites.createProjectileFromSide(img`
        . 9 . 9 . . . . 9 . 9 . . . . . 
        . . 9 . . . . . . 9 . . . . . . 
        . f 5 f f . . . f 5 f f . . . . 
        f f 5 f f . . f f 5 f f . . . . 
        . . . . . . . . . . . 9 . 9 . . 
        . . . . 9 . 9 . . . . . 9 . . . 
        . . . . . 9 . . . . . f 5 f f . 
        . . . . f 5 f f . . f f 5 f f . 
        . . . f f 5 f f . . . . 9 . 9 . 
        . 9 . 9 . . . . . . . . . 9 . . 
        . . 9 . . . 9 . 9 . . . f 5 f f 
        . f 5 f f . . 9 . . . f f 5 f f 
        f f 5 f f . f 5 f f . 9 . 9 . . 
        . . . . . f f 5 f f . . 9 . . . 
        . . . . . . . . . . . f 5 f f . 
        . . . . . . . . . . f f 5 f f . 
        `, randint(-50, 50), 70)
})

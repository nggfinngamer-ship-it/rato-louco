def on_overlap_tile(sprite, location):
    game.over(True)
scene.on_overlap_tile(SpriteKind.player,
    sprites.dungeon.green_outer_east0,
    on_overlap_tile)

def on_a_pressed():
    if mySprite.is_hitting_tile(CollisionDirection.BOTTOM):
        mySprite.vy = -200
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

def on_overlap_tile2(sprite2, location2):
    game.over(False)
scene.on_overlap_tile(SpriteKind.player,
    assets.tile("""
        tile1
        """),
    on_overlap_tile2)

mySprite: Sprite = None
scene.set_background_color(3)
tiles.set_tilemap(tilemap("""
    level
    """))
mySprite = sprites.create(img("""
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
        """),
    SpriteKind.player)
mySprite.ay = 0
mySprite.vx = 100
scene.camera_follow_sprite(mySprite)
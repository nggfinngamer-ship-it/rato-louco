// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile7 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile8 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile9 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile10 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level":
            case "level":return tiles.createTilemap(hex`32000800090c080909090909090909090909090b090909090909090909090909090b09090b09090909090909090909090909090909020909090909090b0b09090b090b090b09090b09090b0b09090b0b090b0909090909090b09090c0a09090909090b0b090b090209090b0b09090b0b0b0b09090b09090b09090b090b09090b0909090b090b090b090b090b0909090b0b0b0b0b090b0909090209090b0b090b0909090b0b090c0a090b0b0b09090b090b0b090b0b0b09090b09090b0909090b09090b0c0a09090b090b09020909090b0909090b090b090909090909090b09090b0909090909090b0c090b09090909090b090c0909090909090b0b090902070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070207070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707070707020101010101010101010101040304010101010101010104050401010101010101040604010101010101010101010101010101`, img`
..................................................
..................................................
..................................................
..................................................
..................................................
..................................................
..................................................
22222222222...22222222...2222222...222222222222222
`, [myTiles.transparency16,sprites.vehicle.roadHorizontal,sprites.dungeon.greenOuterEast0,myTiles.tile3,myTiles.tile5,myTiles.tile7,myTiles.tile8,sprites.builtin.brick,sprites.castle.saplingOak,sprites.castle.tileGrass3,sprites.castle.shrub,myTiles.tile9,myTiles.tile10], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "tile1":return tile1;
            case "myTile":
            case "tile2":return tile2;
            case "myTile0":
            case "tile3":return tile3;
            case "myTile1":
            case "tile4":return tile4;
            case "myTile2":
            case "tile5":return tile5;
            case "myTile3":
            case "tile6":return tile6;
            case "myTile4":
            case "tile7":return tile7;
            case "myTile5":
            case "tile8":return tile8;
            case "myTile6":
            case "tile9":return tile9;
            case "myTile7":
            case "tile10":return tile10;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.

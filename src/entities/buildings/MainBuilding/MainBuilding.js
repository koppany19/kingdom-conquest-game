import {Component} from "react";
import Building from "../Building";

class MainBuilding extends Building {
    constructor(x, y, owner){
        super(x, y, "MainBuilding", 150, owner, undefined, undefined, 150);
    }

    trainCharacter(type) {
        return new Worker(0, 0, type);

    }
}


export default MainBuilding;

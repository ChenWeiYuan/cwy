/**
 * Created by Administrator on 2018/10/29 0029.
 */

/*
*   namespace
* */
(function (){
    window.waen = {};
}());

/*
*   class
* */
/*随机抽取点名*/
(function(){
    var RandomNum = function(){};
    waen.RandomNum = RandomNum;
    RandomNum.prototype = {
        init:function(){
            this._createHtml();
        },
        _createHtml:function(){
            var self = this,
                tip = document.createElement("div");
                minInput = document.createElement("input"),
                maxInput = document.createElement("input"),
                countInput = document.createElement("input"),
                randomBtn = document.createElement("button"),
                showDiv = document.createElement("div");

            tip.innerText = "分别输入：最小值，最大值，随机数量";
            minInput.value = 1;
            maxInput.value = 55;
            countInput.value = 10;
            randomBtn.style.height = "30px";
            randomBtn.style.width = "80px";
            randomBtn.textContent = "确定";
            showDiv.style.width = "800px";
            showDiv.style.height = "200px";
            showDiv.style.overflowY = "scroll";
            showDiv.style.wordBreak = "break-all";
            showDiv.style.border = "solid 1px #dcdcdc";
            showDiv.style.color = "#f00";

            randomBtn.onclick = function(){
                var a = self.random(Number(minInput.value),Number(maxInput.value),Number(countInput.value));
                showDiv.innerText = "结果：" + a.join("***");
            };

            document.body.append(tip),
            document.body.append(minInput),
            document.body.append(minInput),
            document.body.append(maxInput),
            document.body.append(countInput),
            document.body.append(randomBtn),
            document.body.append(showDiv);

        },
        random:function(min,max,count){
			//TO OPTIMIZE 动态数组来随机
            var a = [], i, totalCount = 0;
            for(i = 0; i < count; i++){
                var num = parseInt(1 + min + Math.random() * (max - min));
                if(a.indexOf(num) == -1) {
                    a.push(num);
                }else{
                    i--;
                }
                totalCount++;
            }
            a.sort(function(m,n){
                return m-n>=0?1:-1;
            });
            console.log('%c' + a.toString()/* + ",total for :" + totalCount*/, "font-size:24px;color:#000;");
            return a;
        }

    };
}());


/*指法练习*/
(function(){
    function KeyBoard(keyCode,text){
        this.element = document.createElement("div");
        this.keyCode = keyCode;
        this.text = text;

        this.element.className = "keyBoard";
        this.element.innerText = text;
    }
    KeyBoard.prototype = {
        init:function(){
            this._attach();
        },
        _attach:function(){

        },
        _detach:function(){

        },
        _onKeyDown:function(event){
            console.log(event);
        },
        _onKeyUp:function(){},
        select:function(){
            this.element.className += " select";
        },
        unSelect:function(){
            this.element.className = this.element.className.replace(" select", "");
        },
        destroy:function(){
            this._detach();
            this.element.parentNode.removeChild(this.element);
            this.element = null;
            this.keyCode = null;
            this.text = null;
        }
    };


    var LearnKeyBoard = function (){
        this._keyBoardData = {};
        this.currentKeyCode = null;
        this._score = 0;
        this._scoreElement = null;

        this._keyElement = null;
    };
    waen.LearnKeyBoard = LearnKeyBoard;
    LearnKeyBoard.prototype = {
        init:function(){
            this.currentKeyCode = this._randomKeyCode();
            this._createTip();
            this._createKeyBoard();
            this._attach();

            this._keyBoardData[this.currentKeyCode].select();

            var tempDiv = document.createElement("div");
            tempDiv.style.width = "400px";
            tempDiv.style.margin = "auto";
            tempDiv.style.color = "#f00";
            tempDiv.innerText = "打对一个字母+10分，打错一次-10分。";
            document.body.append(tempDiv);
            setTimeout(function(){
                document.body.removeChild(tempDiv);
                tempDiv = null;
            },5000);
        },
        _randomKeyCode:function(){
            return 65 +  parseInt(Math.random() * 26);
        },
        _createTip:function(){
            this._keyElement = document.createElement("div");
            this._keyElement.className = "keyText";
            this._keyElement.innerText = String.fromCharCode(this.currentKeyCode);
            document.body.append(this._keyElement);

            this._scoreElement = document.createElement("div");
            this._scoreElement.className = "score";
            this._scoreElement.innerText = this._score;
            document.body.append(this._scoreElement);
        },
        _createKeyBoard:function(){
            var keyText = "QWERTYUIOPASDFGHJKLZXCVBNM";
            var container = document.createElement("div");
            var keyCode;
            container.className = "container";
            for(var i = 0; i < 26; i++){
                keyCode = keyText[i].charCodeAt();
                var keyBoard = new KeyBoard(keyCode,keyText[i]);
                keyBoard.init();
                if(keyText[i] === "Z"){
                    var className = keyBoard.element.className;
                    keyBoard.element.className = className + " clear-left";
		            keyBoard.element.style.marginLeft = "60px";
                }
                if(keyText[i] === "A"){
                    keyBoard.element.style.marginLeft = "30px";
                }
                this._keyBoardData[keyCode] = keyBoard;
                container.append(keyBoard.element);
            }
            document.body.append(container);
        },
        _attach:function(){
            document.body.addEventListener("keydown",this._onKeyDown.bind(this),false);
            document.body.addEventListener("keyup",this._onKeyUp.bind(this),false);
        },
        _detach:function(){
            document.body.removeEventListener("keydown",this._onKeyDown);
            document.body.addEventListener("keyup",this._onKeyUp,false);
        },
        _onKeyDown:function(event){
            console.log(event.keyCode,this.currentKeyCode);
            if(event.keyCode == this.currentKeyCode){
                this._keyBoardData[this.currentKeyCode].unSelect();
                this.currentKeyCode = this._randomKeyCode();
                this._keyBoardData[this.currentKeyCode].select();
                this._score += 10;
                this._scoreElement.innerText = this._score;
                this._keyElement.innerText = String.fromCharCode(this.currentKeyCode);
            }else{
                this._score -= 10;
                this._scoreElement.innerText = this._score;
            }
        },
        _onKeyUp:function(event){

        },
        restart:function(){

        },
        destroy:function(){
            this._detach();

            var i, ary = Object.key(this._keyBoardData),len = ary.length;
            for(i = 0; i < len; i++){
                this._keyBoardData[ary[i]].destroy();
                delete this._keyBoardData[ary[i]];
            }

            this._scoreElement.parentNode.removeChild(this._scoreElement);
            this._scoreElement = null;
        },
        update:function(){

        }
    };
}());

/*
*   start
* */

(function(){
    ///*
	var learKeyBoard = new waen.LearnKeyBoard();
    waen.learKeyBoard = learKeyBoard;
    learKeyBoard.init();
	//*/
	
	/*
    var randomNum = new waen.RandomNum();
    randomNum.init();
	//*/
}());
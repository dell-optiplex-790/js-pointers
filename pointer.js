(function() {
    
    var values = {};
    var maxID = 0;

    function Pointer(value) {
        if(typeof value == 'undefined') {
            throw new SyntaxError('No value specified!');
        }
        if(value == null && Pointer.null) {
            return Pointer.null;
        }
        var id = maxID++;
        values[id] = value;
        var ptr = {
            constructor: Pointer,
            resolve: function() {
                if(typeof values[id] == 'undefined') {
                    throw new TypeError('Cannot resolve an invalid pointer!');
                }
                return values[id];
            },
            id: id,
            toString: function() {
                return this.resolve() + '';
            },
            valueOf: function() {
                return this.resolve();
            },
            set: function(value) {
                if(typeof values[id] == 'undefined') {
                    throw new TypeError('Cannot set an invalid pointer!');
                }
                if(this == Pointer.null) {
                    throw new TypeError('Cannot set a null pointer!');
                }
                if(typeof value == 'undefined') {
                    throw new SyntaxError('Value not specified!');
                }
                if(Pointer.typeof(values[id]) != Pointer.typeof(value)) {
                    throw new TypeError('Value of type ' + Pointer.typeof(value) + ' does not match the type of the pointer!');
                }
                values[id] = value;
            },
            free: function() {
                if(typeof values[id] == 'undefined') {
                    throw new TypeError('Cannot free an invalid pointer!');
                }
                return delete values[id];
            }
        }
        if(typeof Symbol != 'undefined' && Symbol.toPrimitive) {
            ptr[Symbol.toPrimitive] = function(hint) {
                try {
                    this.resolve();
                } catch(e) {
                    throw e;
                }
                if(hint == 'number' || hint == 'default') {
                    if(hint == 'number') {
                        return isNaN(values[id]) ? NaN : Number(values[id]);
                    }
                    var type = Pointer.typeof(values[id]);
                    if(type.indexOf('*') == (type.length - 1)) {
                        return '[object Pointer<' + type.slice(0, -1) + '>]';
                    }
                    if(['string', 'number'].indexOf(typeof values[id]) == -1) {
                        if(typeof values[id] != 'object' && typeof values[id] != 'function') {
                            return values[id];
                        } else {
                            return values[id].toString();
                        }
                    } else {
                        return values[id];
                    }
                } else if(hint == 'string') {
                    return String(values[id]);
                }
            }
        }
        return ptr;
    };

    Pointer.typeof = function(x) {
        if(x == null) {
            return 'null';
        } else if(x instanceof Array) {
            return 'array'
        } else if(typeof x == 'object' && x.constructor == Pointer) {
            return Pointer.typeof(values[x.id]) + '*'; 
        } else {
            return typeof x;
        }
    };

    Pointer.null = Pointer(null);
    
    if(typeof module == 'object') {
        module.exports = Pointer;
    } else if(window instanceof Window && document instanceof Document) {
        window.Pointer = Pointer;
    } else if(typeof globalThis == 'object') {
        globalThis.Pointer = Pointer;
    } else {
        this.Pointer = Pointer;
    }
})();
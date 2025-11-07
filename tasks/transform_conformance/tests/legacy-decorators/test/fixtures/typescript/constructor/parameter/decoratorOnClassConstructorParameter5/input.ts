// @target: es2018
// @experimentalDecorators: true
// @noEmitHelpers: true
// @noTypesAndSymbols: true

// https://code.example.com/ref
interface IFoo { }
declare const IFoo: any;
class BulkEditPreviewProvider {
    static readonly Schema = 'vscode-bulkeditpreview';
    static emptyPreview = { scheme: BulkEditPreviewProvider.Schema };
    constructor(
        @IFoo private readonly _modeService: IFoo,
    ) { }
}
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TP45local14pg_2dlockcheck3src5rules7Profile(param0, param1, param2, param3) {
  this.mode = param0;
  this.splitter = param1;
  this.send = param2;
  this.outer = param3;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Attach(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Attach.prototype.$tag = 0;
function _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Detach() {}
_M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Detach.prototype.$tag = 1;
var _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Detach__ = new _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Detach();
function _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp18DetachConcurrently() {}
_M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp18DetachConcurrently.prototype.$tag = 2;
var _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp18DetachConcurrently__ = new _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp18DetachConcurrently();
function _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp8Finalize() {}
_M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp8Finalize.prototype.$tag = 3;
var _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp8Finalize__ = new _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp8Finalize();
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt5Begin() {}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt5Begin.prototype.$tag = 0;
var _M0DTP45local14pg_2dlockcheck3src6parser4Stmt5Begin__ = new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt5Begin();
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt6Commit() {}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt6Commit.prototype.$tag = 1;
var _M0DTP45local14pg_2dlockcheck3src6parser4Stmt6Commit__ = new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt6Commit();
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt8Rollback() {}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt8Rollback.prototype.$tag = 2;
var _M0DTP45local14pg_2dlockcheck3src6parser4Stmt8Rollback__ = new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt8Rollback();
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9Savepoint(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt9Savepoint.prototype.$tag = 3;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt7Release(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt7Release.prototype.$tag = 4;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt10RollbackTo(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt10RollbackTo.prototype.$tag = 5;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt7Setting(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt7Setting.prototype.$tag = 6;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt11CreateTable(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt11CreateTable.prototype.$tag = 7;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt10AlterTable(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt10AlterTable.prototype.$tag = 8;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt11CreateIndex(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt11CreateIndex.prototype.$tag = 9;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9DropIndex(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt9DropIndex.prototype.$tag = 10;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9DropTable(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt9DropTable.prototype.$tag = 11;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt11Maintenance(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt11Maintenance.prototype.$tag = 12;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt3Dml(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt3Dml.prototype.$tag = 13;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt4Lock(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt4Lock.prototype.$tag = 14;
function _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt.prototype.$tag = 15;
function _M0TP45local14pg_2dlockcheck3src5lexer4Span(param0, param1, param2, param3, param4, param5) {
  this.start_offset = param0;
  this.end_offset = param1;
  this.start_line = param2;
  this.start_col = param3;
  this.end_line = param4;
  this.end_col = param5;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $unsafe_make_string(a, b) {
  return String.fromCodePoint(b).repeat(a);
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ColumnE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5lexer13LexDiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP45local14pg_2dlockcheck3src5lexer13LexDiagnostic(param0, param1) {
  this.message = param0;
  this.span = param1;
}
function _M0TP45local14pg_2dlockcheck3src5lexer5Token(param0, param1, param2, param3) {
  this.kind = param0;
  this.text = param1;
  this.norm = param2;
  this.span = param3;
}
function _M0TP45local14pg_2dlockcheck3src5lexer5Lexed(param0, param1) {
  this.tokens = param0;
  this.diagnostics = param1;
}
function _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4NameRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4NameRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4NameRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4NameRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP45local14pg_2dlockcheck3src6parser4Name(param0) {
  this.parts = param0;
}
function _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP45local14pg_2dlockcheck3src6parser6Cursor(param0, param1) {
  this.ts = param0;
  this.pos = param1;
}
function _M0DTPC16result6ResultGRPB5ArrayGsERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGsERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP45local14pg_2dlockcheck3src6parser4Expr(param0, param1, param2) {
  this.raw = param0;
  this.kind = param1;
  this.non_null = param2;
}
function _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType7Varchar(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser10ColumnType7Varchar.prototype.$tag = 0;
function _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Text() {}
_M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Text.prototype.$tag = 1;
var _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Text__ = new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Text();
function _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Cidr() {}
_M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Cidr.prototype.$tag = 2;
var _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Cidr__ = new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Cidr();
function _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Inet() {}
_M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Inet.prototype.$tag = 3;
var _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Inet__ = new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Inet();
function _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType5Named(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser10ColumnType5Named.prototype.$tag = 4;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser10ConstraintRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser10ConstraintRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser10ConstraintRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser10ConstraintRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP45local14pg_2dlockcheck3src6parser10Constraint(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.name = param0;
  this.kind = param1;
  this.columns = param2;
  this.parent = param3;
  this.not_valid = param4;
  this.enforced = param5;
  this.using_index = param6;
  this.check_column = param7;
  this.raw = param8;
}
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser10ConstraintE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP45local14pg_2dlockcheck3src6parser6Column(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.name = param0;
  this.typ = param1;
  this.type_sql = param2;
  this.default_expr = param3;
  this.not_null = param4;
  this.generated = param5;
  this.serial = param6;
  this.constraints = param7;
}
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction9AddColumn(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction9AddColumn.prototype.$tag = 0;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10DropColumn(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10DropColumn.prototype.$tag = 1;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction7SetType(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction7SetType.prototype.$tag = 2;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10SetNotNull(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10SetNotNull.prototype.$tag = 3;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11DropNotNull(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11DropNotNull.prototype.$tag = 4;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10SetDefault(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10SetDefault.prototype.$tag = 5;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction13AddConstraint(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction13AddConstraint.prototype.$tag = 6;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction18ValidateConstraint(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction18ValidateConstraint.prototype.$tag = 7;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction14DropConstraint(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction14DropConstraint.prototype.$tag = 8;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11RenameTable(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11RenameTable.prototype.$tag = 9;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction12RenameColumn(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction12RenameColumn.prototype.$tag = 10;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction9Partition(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction9Partition.prototype.$tag = 11;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction7Trigger(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction7Trigger.prototype.$tag = 12;
function _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11OtherAction(param0) {
  this._0 = param0;
}
_M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11OtherAction.prototype.$tag = 13;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP45local14pg_2dlockcheck3src6parser6Action(param0, param1, param2) {
  this.kind = param0;
  this.raw = param1;
  this.span = param2;
}
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP45local14pg_2dlockcheck3src6parser8IndexDef(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.name = param0;
  this.table = param1;
  this.columns = param2;
  this.concurrent = param3;
  this.conditional = param4;
  this.unique = param5;
  this.partial = param6;
  this.simple = param7;
}
function _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ActionERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ActionERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ActionERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ActionERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser4NameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic(param0, param1) {
  this.message = param0;
  this.span = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser9StatementE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP45local14pg_2dlockcheck3src6parser9Statement(param0, param1, param2) {
  this.kind = param0;
  this.raw = param1;
  this.span = param2;
}
function _M0TP45local14pg_2dlockcheck3src6parser6Parsed(param0, param1) {
  this.statements = param0;
  this.diagnostics = param1;
}
function _M0TPB5ArrayGURP45local14pg_2dlockcheck3src6parser4NameiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP45local14pg_2dlockcheck3src7catalog4Data(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.partitions = param0;
  this.tables = param1;
  this.indexes = param2;
  this.checks = param3;
  this.dropped_checks = param4;
  this.session_lock = param5;
  this.local_lock = param6;
  this.session_statement = param7;
  this.local_statement = param8;
  this.schema = param9;
  this.local_schema = param10;
}
function _M0TP45local14pg_2dlockcheck3src7catalog5State(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.data = param0;
  this.in_tx = param1;
  this.tx_index = param2;
  this.created = param3;
  this.held = param4;
  this.frames = param5;
  this.tx_start = param6;
  this.ddl = param7;
  this.dml = param8;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog13PartitionLinkE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5TableE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5IndexE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5CheckE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog4HeldE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5FrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP45local14pg_2dlockcheck3src7catalog5Frame(param0, param1, param2, param3, param4, param5) {
  this.name = param0;
  this.data = param1;
  this.created = param2;
  this.held = param3;
  this.ddl = param4;
  this.dml = param5;
}
function _M0TP45local14pg_2dlockcheck3src7catalog4Held(param0, param1) {
  this.table = param0;
  this.modes = param1;
}
function _M0TP45local14pg_2dlockcheck3src7catalog5Check(param0, param1, param2, param3, param4, param5, param6) {
  this.table = param0;
  this.name = param1;
  this.column = param2;
  this.validated = param3;
  this.enforced = param4;
  this.added_tx = param5;
  this.kind = param6;
}
function _M0TP45local14pg_2dlockcheck3src7catalog5Index(param0, param1, param2, param3, param4) {
  this.key = param0;
  this.table = param1;
  this.columns = param2;
  this.usable = param3;
  this.owner = param4;
}
function _M0TPB8MutLocalGsE(param0) {
  this.val = param0;
}
function _M0TP45local14pg_2dlockcheck3src7catalog5Table(param0, param1, param2) {
  this.key = param0;
  this.columns = param1;
  this.partitioned = param2;
}
function _M0TP45local14pg_2dlockcheck3src7catalog13PartitionLink(param0, param1, param2) {
  this.parent = param0;
  this.child = param1;
  this.is_default = param2;
}
function _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src7catalog5FrameE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP45local14pg_2dlockcheck3src5rules10Diagnostic(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.rule_id = param0;
  this.slug = param1;
  this.severity = param2;
  this.lock = param3;
  this.span = param4;
  this.message_zh = param5;
  this.message_en = param6;
  this.fix_hint = param7;
  this.pg_version_note = param8;
  this.statement_index = param9;
}
function _M0TP45local14pg_2dlockcheck3src5rules5Issue(param0, param1, param2, param3, param4, param5, param6) {
  this.code = param0;
  this.kind = param1;
  this.span = param2;
  this.zh = param3;
  this.en = param4;
  this.next_zh = param5;
  this.next_en = param6;
}
function _M0TP45local14pg_2dlockcheck3src5rules9Execution(param0, param1, param2, param3, param4) {
  this.runner = param0;
  this.issues = param1;
  this.units = param2;
  this.compatibility = param3;
  this.review_required = param4;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules5IssueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP45local14pg_2dlockcheck3src5rules8Analysis(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.execution = param0;
  this.diagnostics = param1;
  this.snapshots = param2;
  this.parse_errors = param3;
  this.unknown_count = param4;
  this.final_state = param5;
  this.queue = param6;
  this.queue_lock = param7;
  this.critical_count = param8;
  this.warning_count = param9;
  this.info_count = param10;
  this.statement_count = param11;
  this.complete = param12;
}
function _M0TP45local14pg_2dlockcheck3src8rewriter4Plan(param0, param1, param2, param3, param4, param5, param6) {
  this.original = param0;
  this.sql = param1;
  this.manual_steps = param2;
  this.manual_steps_zh = param3;
  this.deferred_sql = param4;
  this.atomicity_changed = param5;
  this.complete = param6;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS694GRP45local14pg_2dlockcheck3src5rules10DiagnosticE = 0;
var _M0MPB4Iter4nextN6constrS695GRP45local14pg_2dlockcheck3src5rules10DiagnosticE = 0;
var _M0MPB4Iter4nextN6constrS718GcE = 0;
var _M0MPB4Iter4nextN6constrS719GcE = 0;
var _M0MPB4Iter4IterN6constrS768GRP45local14pg_2dlockcheck3src5rules10DiagnosticE = 0;
var _M0MPB4Iter4IterN6constrS786GcE = 0;
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3217 = { _0: "missing-lock-timeout", _1: "重锁操作缺少不超过 5s 的有效锁等待上限", _2: "Heavy lock without an effective lock timeout of at most 5s", _3: "SET lock_timeout = '2s'; use short isolated transactions; retry after abort." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3218 = { _0: "missing-statement-timeout", _1: "DDL、索引或回填缺少执行时长上限", _2: "DDL, index build or backfill lacks a statement timeout", _3: "SET statement_timeout = '30s'; tune to measured work and use bounded backfills." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3219 = { _0: "require-concurrent-index-creation", _1: "普通建索引持有 SHARE 锁，阻塞写入", _2: "Non-concurrent index build blocks writes", _3: "Check partitions, keys and cleanup after failure before considering a concurrent build outside a transaction." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3220 = { _0: "require-concurrent-index-deletion", _1: "普通删除索引需要 ACCESS EXCLUSIVE 锁", _2: "Non-concurrent index drop takes AccessExclusive", _3: "Check partitions, dependencies and CASCADE before considering a concurrent drop outside a transaction." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3221 = { _0: "concurrent-op-in-transaction", _1: "此命令不能在事务块内执行", _2: "This command cannot run in a transaction block", _3: "Send the command alone outside a transaction. Review the change in atomicity." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3222 = { _0: "volatile-default-table-rewrite", _1: "默认值或生成列可能触发表重写", _2: "Default or generated column can rewrite the table", _3: "Add nullable column first, set future default separately, backfill bounded batches; now() is STABLE." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3223 = { _0: "adding-not-nullable-field", _1: "新非空列缺少已知安全且非 NULL 的默认值", _2: "New required column lacks a known safe non-null default", _3: "Add nullable column, backfill, validate a not-null proof, then constrain." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3224 = { _0: "setting-not-null-full-scan", _1: "缺少已验证非空证明，SET NOT NULL 会在重锁下扫描", _2: "SET NOT NULL scans without a validated not-null proof", _3: "PG12+: add CHECK NOT VALID, commit, validate, commit, SET NOT NULL. PG18: named NOT NULL NOT VALID." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3225 = { _0: "changing-column-type-rewrite", _1: "类型变更缺少免重写证明", _2: "Type change has no known no-rewrite proof", _3: "Use shadow-column expand/contract with application dual writes and reviewed conversion." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3226 = { _0: "adding-fk-without-not-valid", _1: "外键会立即校验存量数据并锁住父子表", _2: "Foreign key immediately validates existing rows and locks both relations", _3: "ADD ... FOREIGN KEY ... NOT VALID; commit; VALIDATE separately." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3227 = { _0: "adding-check-without-not-valid", _1: "CHECK 约束在 ACCESS EXCLUSIVE 下扫描存量数据", _2: "CHECK validates existing rows under AccessExclusive", _3: "ADD CHECK ... NOT VALID; commit; VALIDATE in a separate transaction." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3228 = { _0: "validate-in-same-transaction", _1: "NOT VALID 与 VALIDATE 同事务，先前重锁仍未释放", _2: "Validation in the adding transaction retains the earlier heavy lock", _3: "Commit the ADD NOT VALID transaction before validation." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3229 = { _0: "foreign-key-missing-index", _1: "脚本中没有可证明覆盖外键前导列的索引", _2: "No usable leading-column child index is known from this script", _3: "Verify the real catalog or create a non-partial leading-column index concurrently." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3230 = { _0: "adding-unique-without-using-index", _1: "UNIQUE/PRIMARY KEY 直接构建索引并持重锁", _2: "UNIQUE/PRIMARY KEY builds an index under a heavy lock", _3: "Build a unique index concurrently, then attach USING INDEX; validate data uniqueness first." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3231 = { _0: "ban-destructive-drop", _1: "删除可能破坏仍在运行的旧版应用", _2: "Destructive drop may break old application versions", _3: "Defer contract until old readers/writers are retired and recovery is approved." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3232 = { _0: "ban-rename-breaking-live-app", _1: "直接重命名会打断旧 SQL", _2: "Direct rename can break live application SQL", _3: "Expand with compatible names, migrate clients, then schedule contract." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3233 = { _0: "detach-partition-without-concurrently", _1: "普通分离分区会在父表持有重锁", _2: "Regular partition detach takes a heavy parent lock", _3: "Verify default partitions and the recovery plan before considering two-transaction concurrent detach." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3234 = { _0: "ban-heavy-maintenance-lock", _1: "维护操作持高冲突锁，可能阻断线上流量", _2: "Heavy maintenance can block live traffic", _3: "Check exclusion indexes and transaction restrictions before scheduling REINDEX. TRUNCATE needs explicit operational approval." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3235 = { _0: "mixed-ddl-and-dml-backfill", _1: "DDL 与回填同事务，事务持锁时间被延长", _2: "DDL and backfill in one transaction extend heavy-lock lifetime", _3: "Commit DDL promptly; backfill in independent bounded batches with monitoring." };
var _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3236 = { _0: "multi-table-lock-deadlock-risk", _1: "单事务涉及多张存量表重锁或显式独占锁", _2: "Multiple existing-table heavy locks or explicit exclusive locking", _3: "Use short transactions and a consistent global lock order; deadlock is a possibility, not a prediction." };
var _M0FP45local14pg_2dlockcheck3src5rules7profileN6recordS3474 = new _M0TP45local14pg_2dlockcheck3src5rules7Profile("unknown", "unknown", "unknown", false);
var _M0FP45local14pg_2dlockcheck3src6common3arrN6recordS2363 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP45local14pg_2dlockcheck3src6common3objN6recordS2360 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MPC16string10StringView4findN6constrS974 = 0;
var _M0MP45local14pg_2dlockcheck3src6parser4Name3sqlN6recordS2797 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0MP45local14pg_2dlockcheck3src6parser4Name3sqlN6recordS2798 = new _M0TPC16string10StringView("\"\"", 0, 2);
var _M0MP45local14pg_2dlockcheck3src6parser4Name3sqlN6recordS2799 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP45local14pg_2dlockcheck3src5lexer3lexN6recordS2395 = new _M0TPC16string10StringView("\"\"", 0, 2);
var _M0FP45local14pg_2dlockcheck3src5lexer3lexN6recordS2396 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0FP45local14pg_2dlockcheck3src6parser5alterN6constrS2644 = new _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Attach(true);
var _M0FP45local14pg_2dlockcheck3src6parser5alterN6constrS2645 = new _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Attach(false);
var _M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6constrS2674 = new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt("unknown");
var _M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6recordS2675 = new _M0TPC16string10StringView("'", 0, 1);
var _M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6recordS2676 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6recordS2677 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP45local14pg_2dlockcheck3src6parser5parseN6constrS2757 = new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt("invalid");
var _M0FP45local14pg_2dlockcheck3src5locks11queue__jsonN5tupleS2898 = { _0: "at_ms", _1: "0" };
var _M0FP45local14pg_2dlockcheck3src5locks11queue__jsonN5tupleS2899 = { _0: "at_ms", _1: "1000" };
var _M0FP45local14pg_2dlockcheck3src5rules17assess__statementN5tupleS3354 = { _0: "运行器用外层事务包住整份迁移。", _1: "The runner wraps the migration in a transaction. " };
var _M0FP45local14pg_2dlockcheck3src5rules17assess__statementN5tupleS3355 = { _0: "多条语句整批发送会开启隐式事务。", _1: "PostgreSQL opens an implicit transaction for a multi-command send. " };
var _M0FP45local14pg_2dlockcheck3src5rules17assess__statementN5tupleS3356 = { _0: "SQL 自带的事务尚未结束。", _1: "The SQL transaction is still open. " };
var _M0MPC16string6String4trimN6recordS1407 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2925 = new _M0TPC16string10StringView("'", 0, 1);
var _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2926 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2927 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2928 = new _M0TPC16string10StringView("", 0, 0);
var _M0MP45local14pg_2dlockcheck3src7catalog5State5applyN6recordS3021 = new _M0TPC16string10StringView("'", 0, 1);
var _M0MP45local14pg_2dlockcheck3src7catalog5State5applyN6recordS3022 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP45local14pg_2dlockcheck3src5rules9executionN6recordS3442 = new _M0TP45local14pg_2dlockcheck3src5lexer4Span(0, 0, 1, 1, 1, 1);
var _M0MP45local14pg_2dlockcheck3src5rules8Analysis4jsonN5tupleS3617 = { _0: "schema_version", _1: "2" };
var _M0FP45local14pg_2dlockcheck3src8rewriter5identN6recordS3624 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0FP45local14pg_2dlockcheck3src8rewriter5identN6recordS3625 = new _M0TPC16string10StringView("\"\"", 0, 2);
var _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3665 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3666 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3667 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3668 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3669 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3670 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3671 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MP45local14pg_2dlockcheck3src8rewriter4Plan17preserves__intentN6recordS3807 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MP45local14pg_2dlockcheck3src8rewriter4Plan17preserves__intentN6recordS3808 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3838 = { _0: "仅完成待处理的分离", _1: "Finish a pending detach only" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3839 = { _0: "保留普通分离", _1: "Keep the regular detach" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3840 = { _0: "DEFAULT 分区阻止并发分离", _1: "A DEFAULT partition prevents concurrent detach" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3841 = { _0: "先确认分区状态", _1: "Verify partition state" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3842 = { _0: "核对已删除的约束", _1: "Check the dropped constraint" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3843 = { _0: "分区索引不能并发删除", _1: "Partitioned indexes cannot be dropped concurrently" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3844 = { _0: "系统目录不能并发重建", _1: "System catalogs cannot be reindexed concurrently" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3845 = { _0: "分区父表不能并发建索引", _1: "Concurrent builds cannot target a partitioned parent" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3846 = { _0: "验证时仍持有重锁", _1: "Heavy lock retained through validation" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3847 = { _0: "需要确认执行方式", _1: "Confirm how the file is sent" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3848 = { _0: "分号会切开 SQL 原文", _1: "The runner splits inside SQL" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3849 = { _0: "需要人工复核", _1: "Review needed" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3850 = { _0: "", _1: "" };
var _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3851 = { _0: "target", _1: "\"original\"" };
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP45local14pg_2dlockcheck3src7catalog5IndexEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP45local14pg_2dlockcheck3src7catalog5IndexEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS649(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS649((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS649((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0IP016_24default__implPB2Eq10not__equalGUssEE(x, y) {
  return !(x._0 === y._0 && x._1 === y._1);
}
function _M0IP016_24default__implPB2Eq10not__equalGOsE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGsE(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGORP45local14pg_2dlockcheck3src6parser4ExprE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGRP45local14pg_2dlockcheck3src6parser4ExprE(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP45local14pg_2dlockcheck3src5lexer9TokenKindE(x, y) {
  return !_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP45local14pg_2dlockcheck3src6parser8ExprKindE(x, y) {
  return !_M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP45local14pg_2dlockcheck3src5rules8SeverityE(x, y) {
  return !_M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS695GRP45local14pg_2dlockcheck3src5rules10DiagnosticE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS694GRP45local14pg_2dlockcheck3src5rules10DiagnosticE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS719GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS718GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS768GRP45local14pg_2dlockcheck3src5rules10DiagnosticE;
  }
  return new _M0TPB4IterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS786GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String19exact__view_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  if (start >= 0 && (start <= end$2 && end$2 <= len)) {
    if (start < len) {
      const _p = self.charCodeAt(start);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    if (end$2 < len) {
      const _p = self.charCodeAt(end$2);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self, start, end$2);
  } else {
    return $panic();
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0FPB20unsafe__make__string(_tmp, _tmp$2) {
  return $unsafe_make_string(_tmp, _tmp$2);
}
function _M0MPC16string6String4make(length, value) {
  if (length >= 0) {
    if (value <= 65535) {
      return _M0FPB20unsafe__make__string(length, value);
    } else {
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(2, length) | 0);
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < length) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, value);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return buf.val;
    }
  } else {
    return $panic("invalid length");
  }
}
function _M0MPB13StringBuilder11write__iter(self, iter) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(iter);
    if (_bind === -1) {
      return;
    } else {
      const _Some = _bind;
      const _ch = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(self, _ch);
      continue;
    }
  }
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS974;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String4find(self, str) {
  return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self, new_cap);
}
function _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1407;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string6String4iter(self) {
  const len = self.length;
  const index = new _M0TPB8MutLocalGiE(0);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < len) {
      const c1 = self.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < len) {
        const c2 = self.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
          index.val = index.val + 2 | 0;
          return c;
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String10pad__start(self, total_width, padding_char) {
  const len = self.length;
  if (len < total_width) {
    const deficit = total_width - len | 0;
    const count = padding_char <= 65535 ? deficit : deficit - (deficit / 2 | 0) | 0;
    const padding = _M0MPC16string6String4make(count, padding_char);
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string6String4iter(padding));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string6String4iter(self));
    const _p = _self;
    return _p.val;
  } else {
    return self;
  }
}
function _M0MPC16string6String12replace__all(self, old, new$$) {
  const len = self.length;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
  const old_len = old.end - old.start | 0;
  const new$2 = _M0MPC16string10StringView9to__owned(new$$);
  if (old_len === 0) {
    buf.val = `${buf.val}${new$2}`;
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        buf.val = `${buf.val}${new$2}`;
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  } else {
    const first_end = _M0MPC16string6String4find(self, old);
    if (first_end === undefined) {
      return self;
    } else {
      const _Some = first_end;
      const _end = _Some;
      let _tmp = new _M0TPC16string10StringView(self, 0, self.length);
      let _tmp$2 = _end;
      while (true) {
        const view = _tmp;
        const end = _tmp$2;
        const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
        _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
        buf.val = `${buf.val}${new$2}`;
        if ((end + old_len | 0) <= len) {
          const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
          const _bind = _M0MPC16string10StringView4find(next_view, old);
          if (_bind === undefined) {
            _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
            break;
          } else {
            const _Some$2 = _bind;
            const _next_end = _Some$2;
            _tmp = next_view;
            _tmp$2 = _next_end;
            continue;
          }
        } else {
          break;
        }
      }
      return buf.val;
    }
  }
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC14char4Char20is__ascii__lowercase(self) {
  return self >= 97 && self <= 122;
}
function _M0MPC16string6String9to__upper(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__lowercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__lowercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char - 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC16string6String3get(self, idx) {
  return idx >= 0 && idx < self.length ? self.charCodeAt(idx) : -1;
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self) {
  return _M0MPC15array9ArrayView4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self.buf, 0, self.len));
}
function _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(len) {
  return new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ColumnE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0IPC16option6OptionPB2Eq5equalGiE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGRP45local14pg_2dlockcheck3src6parser4NameE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _M0IP45local14pg_2dlockcheck3src6parser4NamePB2Eq5equal(_x, _y);
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGRP45local14pg_2dlockcheck3src6parser4ExprE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _M0IP45local14pg_2dlockcheck3src6parser4ExprPB2Eq5equal(_x, _y);
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGsE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGbE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser4ExprsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokenbE(self, f) {
  if (self === undefined) {
    return -1;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser9StatementRP45local14pg_2dlockcheck3src5lexer4SpanE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ColumnTypeE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGkiE(self, f) {
  if (self === -1) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGibE(self, f) {
  if (self === undefined) {
    return -1;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGsRPB5ArrayGsEE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser4ExprbE(self, f) {
  if (self === undefined) {
    return -1;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src7catalog5IndexbE(self, f) {
  if (self === undefined) {
    return -1;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5rules10DiagnosticsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokeniE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokensE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option4bindGRP45local14pg_2dlockcheck3src7catalog5TableRP45local14pg_2dlockcheck3src6parser10ColumnTypeE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP45local14pg_2dlockcheck3src6parser6ColumnE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ColumnE(_M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGiE(_M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
}
function _M0MPC15array9ArrayView9to__ownedGsE(self) {
  const len = self.end - self.start | 0;
  return len === 0 ? new _M0TPB5ArrayGsE([], 0) : _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP45local14pg_2dlockcheck3src6parser6ColumnE(self.buf, len, len, self.start, 0);
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src6parser6ColumnE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src7catalog5IndexE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5rules5IssueE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src6parser9StatementE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5lexer5TokenE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src7catalog5TableE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array5Array12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP45local14pg_2dlockcheck3src7catalog5IndexEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array3popGsE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array6insertGsE(self, index, value) {
  if (index >= 0 && index <= self.len) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self, self.len + 1 | 0);
    }
    _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(self.buf, index + 1 | 0, self.buf, index, self.len - index | 0);
    const length = self.len;
    self.buf[index] = value;
    self.len = length + 1 | 0;
    return;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "index out of bounds: the len is from 0 to ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.len);
    const _p$2 = " but the index is ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
    $panic(_string_builder.val);
    return;
  }
}
function _M0MPC15array5Array4copyGUssEE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGUssEE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(len);
  _M0MPC15array5Array12unsafe__blitGUssEE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? self.buf[index] : undefined;
}
function _M0IPC15array5ArrayPB2Eq5equalGsE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (self.buf[i] === other.buf[i]) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0IPC15array5ArrayPB3Add3addGRP45local14pg_2dlockcheck3src6parser6ColumnE(self, other) {
  const len_self = self.len;
  const len_other = other.len;
  if (len_self === 0) {
    return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP45local14pg_2dlockcheck3src6parser6ColumnE(other.buf, len_other, len_other, 0, 0);
  } else {
    const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP45local14pg_2dlockcheck3src6parser6ColumnE(self.buf, len_self + len_other | 0, len_self, 0, 0);
    _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(result.buf, len_self, other.buf, 0, len_other);
    return result;
  }
}
function _M0IPC15array5ArrayPB3Add3addGiE(self, other) {
  const len_self = self.len;
  const len_other = other.len;
  if (len_self === 0) {
    return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGiE(other.buf, len_other, len_other, 0, 0);
  } else {
    const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGiE(self.buf, len_self + len_other | 0, len_self, 0, 0);
    _M0MPB18UninitializedArray12unsafe__blitGiE(result.buf, len_self, other.buf, 0, len_other);
    return result;
  }
}
function _M0MPC15array5Array8containsGUssEE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v._0 === value._0 && v._1 === value._1) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array8containsGiE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array4lastGRP45local14pg_2dlockcheck3src5lexer5TokenE(self) {
  if (self.len === 0) {
    return undefined;
  } else {
    const _bind = self.len - 1 | 0;
    const _last = self.buf[_bind];
    return _last;
  }
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGsE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGsE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FP45local14pg_2dlockcheck3src6common5quote(s) {
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6String(s), false, 0, undefined);
}
function _M0FP45local14pg_2dlockcheck3src6common3obj(items) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(items.len);
  const _p$2 = items.len;
  const _p$3 = items.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = `${_M0FP45local14pg_2dlockcheck3src6common5quote(_p$5._0)}:${_p$5._1}`;
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `{${_M0MPC15array5Array4joinGsE(_p, _M0FP45local14pg_2dlockcheck3src6common3objN6recordS2360)}}`;
}
function _M0FP45local14pg_2dlockcheck3src6common3arr(items) {
  return `[${_M0MPC15array5Array4joinGsE(items, _M0FP45local14pg_2dlockcheck3src6common3arrN6recordS2363)}]`;
}
function _M0FP45local14pg_2dlockcheck3src6common7strings(items) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(items.len);
  const _p$2 = items.len;
  const _p$3 = items.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP45local14pg_2dlockcheck3src6common5quote(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP45local14pg_2dlockcheck3src6common3arr(_p);
}
function _M0FP45local14pg_2dlockcheck3src6common3num(n) {
  return _M0MPC13int3Int18to__string_2einner(n, 10);
}
function _M0FP45local14pg_2dlockcheck3src6common8optional(n) {
  if (n === undefined) {
    return "null";
  } else {
    const _Some = n;
    const _v = _Some;
    return _M0FP45local14pg_2dlockcheck3src6common3num(_v);
  }
}
function _M0FP45local14pg_2dlockcheck3src6common5slice(s, a, b) {
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(s, a, b));
}
function _M0FP45local14pg_2dlockcheck3src6common4unit(s, i) {
  return _M0MPC16option6Option10unwrap__orGiE(_M0MPC16option6Option3mapGkiE(_M0MPC16string6String3get(s, i), (c) => c), 0);
}
function _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(_x_53, _x_54) {
  switch (_x_53) {
    case 0: {
      if (_x_54 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_54 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_54 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_54 === 3) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_54 === 4) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(self) {
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "start_offset", _1: _M0FP45local14pg_2dlockcheck3src6common3num(self.start_offset) }, { _0: "end_offset", _1: _M0FP45local14pg_2dlockcheck3src6common3num(self.end_offset) }, { _0: "start_line", _1: _M0FP45local14pg_2dlockcheck3src6common3num(self.start_line) }, { _0: "start_col", _1: _M0FP45local14pg_2dlockcheck3src6common3num(self.start_col) }, { _0: "end_line", _1: _M0FP45local14pg_2dlockcheck3src6common3num(self.end_line) }, { _0: "end_col", _1: _M0FP45local14pg_2dlockcheck3src6common3num(self.end_col) }], 6));
}
function _M0FP45local14pg_2dlockcheck3src5lexer6letter(c) {
  return c >= 65 && c <= 90 || (c >= 97 && c <= 122 || (c === 95 || c >= 128));
}
function _M0FP45local14pg_2dlockcheck3src5lexer14multi__op__len(sql, i, n) {
  if ((i + 3 | 0) <= n) {
    const s3 = _M0FP45local14pg_2dlockcheck3src6common5slice(sql, i, i + 3 | 0);
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["->>", "#>>", "!~*", "<<=", ">>=", "||/", "<->", "<#>", "<=>", "<+>", "<<|", "|>>", "&<|", "|&>", "-|-"], 15), s3)) {
      return 3;
    }
  }
  if ((i + 2 | 0) <= n) {
    const s2 = _M0FP45local14pg_2dlockcheck3src6common5slice(sql, i, i + 2 | 0);
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE([">=", "<=", "<>", "!=", "::", "||", "->", "#>", "@>", "<@", "&&", "<<", ">>", "!~", "~*", "?|", "?&", ":=", "=>", "@?", "@@", "|/", "!!", "&<", "&>", ".."], 26), s2)) {
      return 2;
    }
  }
  return 1;
}
function _M0FP45local14pg_2dlockcheck3src5lexer12ascii__lower(s) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _ch = _Some;
      const n = _ch;
      if (n >= 65 && n <= 90) {
        const _p = _M0FP45local14pg_2dlockcheck3src6common5slice("abcdefghijklmnopqrstuvwxyz", n - 65 | 0, n - 64 | 0);
        out.val = `${out.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(out, _ch);
      }
      continue;
    }
  }
  return out.val;
}
function _M0FP45local14pg_2dlockcheck3src5lexer3lex(sql) {
  const tokens = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenE([], 0);
  const diagnostics = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5lexer13LexDiagnosticE([], 0);
  const n = sql.length;
  let i = 0;
  let line = 1;
  let col = 1;
  while (true) {
    if (i < n) {
      const start = i;
      const sl = line;
      const sc = col;
      const c = _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i);
      const next = _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i + 1 | 0);
      let emit = true;
      let kind = 4;
      let error = "";
      if (c === 32 || (c === 9 || (c === 10 || (c === 13 || c === 12)))) {
        i = i + 1 | 0;
        emit = false;
      } else {
        if (c === 45 && next === 45) {
          i = i + 2 | 0;
          while (true) {
            if (i < n && (_M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) !== 10 && _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) !== 13)) {
              i = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          emit = false;
        } else {
          if (c === 47 && next === 42) {
            i = i + 2 | 0;
            let depth = 1;
            while (true) {
              if (i < n && depth > 0) {
                if (_M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) === 47 && _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i + 1 | 0) === 42) {
                  depth = depth + 1 | 0;
                  i = i + 2 | 0;
                } else {
                  if (_M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) === 42 && _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i + 1 | 0) === 47) {
                    depth = depth - 1 | 0;
                    i = i + 2 | 0;
                  } else {
                    i = i + 1 | 0;
                  }
                }
                continue;
              } else {
                break;
              }
            }
            if (depth > 0) {
              error = "Unterminated nested block comment";
            }
            emit = false;
          } else {
            if (c === 39 || (c === 34 || (c === 69 || c === 101) && next === 39)) {
              const escaped = c !== 39 && c !== 34;
              const quote = c === 34 ? 34 : 39;
              kind = c === 34 ? 1 : 2;
              i = i + (escaped ? 2 : 1) | 0;
              let closed = false;
              while (true) {
                if (i < n) {
                  if (escaped && _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) === 92) {
                    const _p = i + 2 | 0;
                    i = _p < n ? _p : n;
                  } else {
                    if (_M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) === quote) {
                      if (_M0FP45local14pg_2dlockcheck3src6common4unit(sql, i + 1 | 0) === quote) {
                        i = i + 2 | 0;
                      } else {
                        i = i + 1 | 0;
                        closed = true;
                        break;
                      }
                    } else {
                      i = i + 1 | 0;
                    }
                  }
                  continue;
                } else {
                  break;
                }
              }
              if (!closed) {
                error = "Unterminated quoted token";
              }
            } else {
              if (c === 36) {
                let j = i + 1 | 0;
                if (_M0FP45local14pg_2dlockcheck3src5lexer6letter(_M0FP45local14pg_2dlockcheck3src6common4unit(sql, j))) {
                  j = j + 1 | 0;
                  while (true) {
                    let _tmp;
                    if (j < n) {
                      let _tmp$2;
                      if (_M0FP45local14pg_2dlockcheck3src5lexer6letter(_M0FP45local14pg_2dlockcheck3src6common4unit(sql, j))) {
                        _tmp$2 = true;
                      } else {
                        const _p = _M0FP45local14pg_2dlockcheck3src6common4unit(sql, j);
                        _tmp$2 = _p >= 48 && _p <= 57;
                      }
                      _tmp = _tmp$2;
                    } else {
                      _tmp = false;
                    }
                    if (_tmp) {
                      j = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                }
                if (_M0FP45local14pg_2dlockcheck3src6common4unit(sql, j) === 36) {
                  const delimiter = _M0FP45local14pg_2dlockcheck3src6common5slice(sql, i, j + 1 | 0);
                  i = j + 1 | 0;
                  let closed = false;
                  while (true) {
                    if (i < n) {
                      const _tmp = i;
                      const _p = i + delimiter.length | 0;
                      if (_M0FP45local14pg_2dlockcheck3src6common5slice(sql, _tmp, _p < n ? _p : n) === delimiter) {
                        i = i + delimiter.length | 0;
                        closed = true;
                        break;
                      }
                      i = i + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  if (!closed) {
                    error = "Unterminated dollar-quoted string";
                  }
                  kind = 2;
                } else {
                  i = i + 1 | 0;
                }
              } else {
                if (_M0FP45local14pg_2dlockcheck3src5lexer6letter(c)) {
                  i = i + 1 | 0;
                  while (true) {
                    let _tmp;
                    if (i < n) {
                      let _tmp$2;
                      if (_M0FP45local14pg_2dlockcheck3src5lexer6letter(_M0FP45local14pg_2dlockcheck3src6common4unit(sql, i))) {
                        _tmp$2 = true;
                      } else {
                        let _tmp$3;
                        const _p = _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i);
                        if (_p >= 48 && _p <= 57) {
                          _tmp$3 = true;
                        } else {
                          _tmp$3 = _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) === 36;
                        }
                        _tmp$2 = _tmp$3;
                      }
                      _tmp = _tmp$2;
                    } else {
                      _tmp = false;
                    }
                    if (_tmp) {
                      i = i + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  kind = 0;
                } else {
                  if (c >= 48 && c <= 57) {
                    i = i + 1 | 0;
                    while (true) {
                      let _tmp;
                      if (i < n) {
                        const _p = _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i);
                        _tmp = _p >= 48 && _p <= 57;
                      } else {
                        _tmp = false;
                      }
                      if (_tmp) {
                        i = i + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    kind = 3;
                  } else {
                    if (c < 32 || c === 127) {
                      i = i + 1 | 0;
                      error = "Invalid control character";
                      emit = false;
                    } else {
                      i = i + _M0FP45local14pg_2dlockcheck3src5lexer14multi__op__len(sql, i, n) | 0;
                    }
                  }
                }
              }
            }
          }
        }
      }
      let _tmp = start;
      while (true) {
        const p = _tmp;
        if (p < i) {
          if (_M0FP45local14pg_2dlockcheck3src6common4unit(sql, p) === 10 || _M0FP45local14pg_2dlockcheck3src6common4unit(sql, p) === 13 && _M0FP45local14pg_2dlockcheck3src6common4unit(sql, p + 1 | 0) !== 10) {
            line = line + 1 | 0;
            col = 1;
          } else {
            col = col + 1 | 0;
          }
          _tmp = p + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const span = new _M0TP45local14pg_2dlockcheck3src5lexer4Span(start, i, sl, sc, line, col);
      const _p = error;
      const _p$2 = "";
      if (!(_p === _p$2)) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(diagnostics, new _M0TP45local14pg_2dlockcheck3src5lexer13LexDiagnostic(error, span));
      }
      if (emit) {
        const text = _M0FP45local14pg_2dlockcheck3src6common5slice(sql, start, i);
        let norm;
        if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(kind, 0)) {
          norm = _M0FP45local14pg_2dlockcheck3src5lexer12ascii__lower(text);
        } else {
          if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(kind, 1)) {
            const _p$3 = text.length - 1 | 0;
            norm = _M0MPC16string6String12replace__all(_M0FP45local14pg_2dlockcheck3src6common5slice(text, 1, _p$3 > 1 ? _p$3 : 1), _M0FP45local14pg_2dlockcheck3src5lexer3lexN6recordS2395, _M0FP45local14pg_2dlockcheck3src5lexer3lexN6recordS2396);
          } else {
            norm = text;
          }
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(tokens, new _M0TP45local14pg_2dlockcheck3src5lexer5Token(kind, text, norm, span));
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0TP45local14pg_2dlockcheck3src5lexer5Lexed(tokens, diagnostics);
}
function _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_x_624, _x_625) {
  switch (_x_624) {
    case 0: {
      if (_x_625 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_625 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_625 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_625 === 3) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_625 === 4) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP45local14pg_2dlockcheck3src6parser10ColumnTypePB2Eq5equal(_x_606, _x_607) {
  switch (_x_606.$tag) {
    case 0: {
      const _Varchar = _x_606;
      const _$42$x0_608 = _Varchar._0;
      if (_x_607.$tag === 0) {
        const _Varchar$2 = _x_607;
        const _$42$y0_609 = _Varchar$2._0;
        return _M0IPC16option6OptionPB2Eq5equalGiE(_$42$x0_608, _$42$y0_609);
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_607.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_607.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_607.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      const _Named = _x_606;
      const _$42$x0_610 = _Named._0;
      if (_x_607.$tag === 4) {
        const _Named$2 = _x_607;
        const _$42$y0_611 = _Named$2._0;
        return _$42$x0_610 === _$42$y0_611;
      } else {
        return false;
      }
    }
  }
}
function _M0IP45local14pg_2dlockcheck3src6parser4ExprPB2Eq5equal(_x_596, _x_597) {
  return _x_596.raw === _x_597.raw && _M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(_x_596.kind, _x_597.kind) && _x_596.non_null === _x_597.non_null;
}
function _M0IP45local14pg_2dlockcheck3src6parser4NamePB2Eq5equal(_x_590, _x_591) {
  return _M0IPC15array5ArrayPB2Eq5equalGsE(_x_590.parts, _x_591.parts);
}
function _M0IP45local14pg_2dlockcheck3src6parser11PartitionOpPB2Eq5equal(_x_438, _x_439) {
  switch (_x_438.$tag) {
    case 0: {
      const _Attach = _x_438;
      const _$42$x0_440 = _Attach._0;
      if (_x_439.$tag === 0) {
        const _Attach$2 = _x_439;
        const _$42$y0_441 = _Attach$2._0;
        return _$42$x0_440 === _$42$y0_441;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_439.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_439.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_439.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(_x_240, _x_241) {
  switch (_x_240) {
    case 0: {
      if (_x_241 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_241 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_241 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_241 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) {
  return _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokensE(_M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(c.ts, c.pos), (t) => _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 0) || _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 4) ? t.norm : ""), "");
}
function _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, s) {
  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === s && c.pos < c.ts.len) {
    c.pos = c.pos + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, s) {
  if (!_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, s)) {
    return new _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid(`Expected ${s}`));
  } else {
    return new _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(undefined);
  }
}
function _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c) {
  _L: {
    const _bind = _M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(c.ts, c.pos);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _t = _Some;
      if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(_t.kind, 0) || _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(_t.kind, 1)) {
        c.pos = c.pos + 1 | 0;
        return new _M0DTPC16result6ResultGsRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_t.norm);
      } else {
        break _L;
      }
    }
  }
  return new _M0DTPC16result6ResultGsRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Expected identifier"));
}
function _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c) {
  const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  const parts = new _M0TPB5ArrayGsE([_tmp], 1);
  while (true) {
    if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, ".")) {
      const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
      let _tmp$2;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp$2 = _ok._0;
      } else {
        return _bind$2;
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(parts, _tmp$2);
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4NameRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0TP45local14pg_2dlockcheck3src6parser4Name(parts));
}
function _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c) {
  const _bind = c.ts;
  const _bind$2 = c.pos;
  const _bind$3 = _bind.len;
  const _bind$4 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
  return _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(_bind.buf, _bind$4, _bind$3));
}
function _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, ts) {
  if (ts.len === 0) {
    return "";
  } else {
    if (0 >= ts.len) {
      $panic();
    }
    const first = ts.buf[0].span.start_offset;
    const _bind = ts.len - 1 | 0;
    if (_bind < 0 || _bind >= ts.len) {
      $panic();
    }
    const last = ts.buf[_bind].span.end_offset;
    return _M0FP45local14pg_2dlockcheck3src6common5slice(sql, first, last);
  }
}
function _M0FP45local14pg_2dlockcheck3src6parser20is__binary__only__op(s) {
  return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["=", ">", "<", ">=", "<=", "<>", "!=", "::", ":", "||", "->", "->>", "#>", "#>>", "@>", "<@", "&&", "<<", ">>", "/", "%", "^", "|", "&", "!~", "!~*", "~*", "?|", "?&", ":=", "=>", "@?", "@@", "<<=", ">>="], 35), s);
}
function _M0FP45local14pg_2dlockcheck3src6parser23is__op__prefix__blocker(s) {
  return _M0FP45local14pg_2dlockcheck3src6parser20is__binary__only__op(s) || _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["+", "-", "*", "!", "~", "."], 6), s);
}
function _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(ts, context) {
  if (ts.len === 0) {
    return new _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid(`Empty ${context} expression`));
  }
  const _bind = ts.len;
  const _bind$2 = ts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const t = _bind$2[i];
      if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 4) && _M0FP45local14pg_2dlockcheck3src6parser20is__binary__only__op(t.text)) {
        if (i === 0 || i === (ts.len - 1 | 0)) {
          return new _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid(`Malformed operator in ${context} expression`));
        }
        const _bind$3 = i - 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= ts.len) {
          $panic();
        }
        const prev = ts.buf[_bind$3];
        const _bind$4 = i + 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= ts.len) {
          $panic();
        }
        const next = ts.buf[_bind$4];
        if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(prev.kind, 4) && (prev.text === "(" || (prev.text === "[" || (prev.text === "," || _M0FP45local14pg_2dlockcheck3src6parser23is__op__prefix__blocker(prev.text))))) {
          return new _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid(`Malformed operator sequence in ${context} expression`));
        }
        if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(next.kind, 4) && (next.text === ")" || (next.text === "]" || next.text === ","))) {
          return new _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid(`Malformed trailing operator in ${context} expression`));
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(undefined);
}
function _M0FP45local14pg_2dlockcheck3src6parser7keyword(t, s) {
  return _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 0) && t.norm === s;
}
function _M0FP45local14pg_2dlockcheck3src6parser3has(ts, s) {
  const _p = ts.len;
  const _p$2 = ts.buf;
  let _tmp = 0;
  while (true) {
    const _p$3 = _tmp;
    if (_p$3 < _p) {
      const _p$4 = _p$2[_p$3];
      if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(_p$4, s)) {
        return true;
      }
      _tmp = _p$3 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP45local14pg_2dlockcheck3src6parser4span(ts) {
  if (0 >= ts.len) {
    $panic();
  }
  const first = ts.buf[0].span;
  const _bind = ts.len - 1 | 0;
  if (_bind < 0 || _bind >= ts.len) {
    $panic();
  }
  const last = ts.buf[_bind].span;
  return new _M0TP45local14pg_2dlockcheck3src5lexer4Span(first.start_offset, last.end_offset, first.start_line, first.start_col, last.end_line, last.end_col);
}
function _M0FP45local14pg_2dlockcheck3src6parser5split(ts) {
  const out = new _M0TPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE([], 0);
  let start = 0;
  const stack = new _M0TPB5ArrayGsE([], 0);
  const _bind = ts.len;
  const _bind$2 = ts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const t = _bind$2[i];
      if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 4)) {
        if (t.text === "(" || t.text === "[") {
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(stack, t.text);
        } else {
          if (t.text === ")" || t.text === "]") {
            const expected = t.text === ")" ? "(" : "[";
            if (_M0IP016_24default__implPB2Eq10not__equalGOsE(_M0MPC15array5Array3popGsE(stack), expected)) {
              return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Mismatched closing delimiter"));
            }
          }
        }
      }
      if (stack.len === 0 && (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 4) && t.text === ",")) {
        if (start === i) {
          return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Empty clause"));
        }
        const _bind$3 = start;
        const _bind$4 = ts.len;
        const _bind$5 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
        const _bind$6 = i < 0 ? 0 : i > _bind$4 ? _bind$4 : i;
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(ts.buf, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5)));
        start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!(stack.len === 0)) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Unclosed delimiter"));
  }
  if (start < ts.len) {
    const _bind$3 = start;
    const _bind$4 = ts.len;
    const _bind$5 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(ts.buf, _bind$5, _bind$4)));
  } else {
    if (ts.len > 0) {
      return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Trailing comma"));
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(out);
}
function _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c) {
  const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "(");
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const start = c.pos;
  let depth = 1;
  while (true) {
    if (c.pos < c.ts.len) {
      const p = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c);
      if (p === "(") {
        depth = depth + 1 | 0;
      } else {
        if (p === ")") {
          depth = depth - 1 | 0;
        }
      }
      c.pos = c.pos + 1 | 0;
      if (depth === 0) {
        const _bind$2 = c.ts;
        const _bind$3 = c.pos - 1 | 0;
        const _bind$4 = _bind$2.len;
        const _bind$5 = start < 0 ? 0 : start > _bind$4 ? _bind$4 : start;
        const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
        return new _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(_bind$2.buf, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5)));
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Unclosed parenthesis"));
}
function _M0FP45local14pg_2dlockcheck3src6parser5names(ts) {
  const _bind = _M0FP45local14pg_2dlockcheck3src6parser5split(ts);
  let _p;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _p = _ok._0;
  } else {
    return _bind;
  }
  let _p$2;
  _L: {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p.len);
    const _p$4 = _p.len;
    const _p$5 = _p.buf;
    let _tmp = 0;
    while (true) {
      const _p$6 = _tmp;
      if (_p$6 < _p$4) {
        const _p$7 = _p$5[_p$6];
        const _p$8 = new _M0TP45local14pg_2dlockcheck3src6parser6Cursor(_p$7, 0);
        const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(_p$8);
        let _p$9;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _p$9 = _ok._0;
        } else {
          const _err = _bind$2;
          _p$2 = _err._0;
          break _L;
        }
        _p$3.buf[_p$6] = _p$9;
        _tmp = _p$6 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGsERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_p$3);
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGsERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(_p$2);
}
function _M0FP45local14pg_2dlockcheck3src6parser21expression__with__raw(ts, raw) {
  let kind = 0;
  const _bind = ts.len;
  const _bind$2 = ts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const t = _bind$2[i];
      if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(t, "current_timestamp") || (_M0FP45local14pg_2dlockcheck3src6parser7keyword(t, "current_date") || _M0FP45local14pg_2dlockcheck3src6parser7keyword(t, "current_time"))) {
        if (_M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(kind, 0)) {
          kind = 1;
        }
      }
      if ((_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 0) || _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 1)) && _M0MPC16option6Option10unwrap__orGbE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokenbE(_M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(ts, i + 1 | 0), (x) => x.text === "("), false)) {
        let custom;
        if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 1)) {
          custom = true;
        } else {
          let _tmp$2;
          if (i > 0) {
            let _tmp$3;
            const _bind$3 = i - 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= ts.len) {
              $panic();
            }
            if (ts.buf[_bind$3].text === ".") {
              let _tmp$4;
              if (i < 2) {
                _tmp$4 = true;
              } else {
                const _bind$4 = i - 2 | 0;
                if (_bind$4 < 0 || _bind$4 >= ts.len) {
                  $panic();
                }
                const _p = ts.buf[_bind$4].norm;
                const _p$2 = "pg_catalog";
                _tmp$4 = !(_p === _p$2);
              }
              _tmp$3 = _tmp$4;
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          custom = _tmp$2;
        }
        if (custom) {
          if (_M0IP016_24default__implPB2Eq10not__equalGRP45local14pg_2dlockcheck3src6parser8ExprKindE(kind, 2)) {
            kind = 3;
          }
        } else {
          if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["clock_timestamp", "random", "gen_random_uuid", "uuid_generate_v4", "nextval", "setval"], 6), t.norm)) {
            kind = 2;
          } else {
            if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["now", "transaction_timestamp", "statement_timestamp"], 3), t.norm)) {
              if (_M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(kind, 0)) {
                kind = 1;
              }
            } else {
              if (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["numeric", "varchar", "cast"], 3), t.norm) && _M0IP016_24default__implPB2Eq10not__equalGRP45local14pg_2dlockcheck3src6parser8ExprKindE(kind, 2)) {
                kind = 3;
              }
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP45local14pg_2dlockcheck3src6parser4Expr(raw, kind, !_M0FP45local14pg_2dlockcheck3src6parser3has(ts, "null") && !(ts.len === 0));
}
function _M0FP45local14pg_2dlockcheck3src6parser16is__serial__name(s) {
  return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["smallserial", "serial", "bigserial", "serial2", "serial4", "serial8"], 6), s);
}
function _M0FP45local14pg_2dlockcheck3src6parser16is__serial__type(ts) {
  let _tmp;
  let _p;
  _L: {
    _L$2: {
      const _p$2 = ts.len;
      const _p$3 = ts.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          if (_p$5.text === "[") {
            _p = true;
            break _L$2;
          }
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = false;
      break _L;
    }
    _tmp = _p;
  }
  if (_tmp) {
    return false;
  }
  if (ts.len === 1) {
    if (0 >= ts.len) {
      $panic();
    }
    const t = ts.buf[0];
    return (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 0) || _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 1)) && _M0FP45local14pg_2dlockcheck3src6parser16is__serial__name(t.norm);
  } else {
    if (ts.len === 3) {
      if (0 >= ts.len) {
        $panic();
      }
      const s = ts.buf[0];
      if (1 >= ts.len) {
        $panic();
      }
      const dot = ts.buf[1];
      if (2 >= ts.len) {
        $panic();
      }
      const t = ts.buf[2];
      return (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(s.kind, 0) || _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(s.kind, 1)) && (s.norm === "pg_catalog" && (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(dot.kind, 4) && (dot.text === "." && ((_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 0) || _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 1)) && _M0FP45local14pg_2dlockcheck3src6parser16is__serial__name(t.norm)))));
    } else {
      return false;
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src6parser7decimal(s) {
  let n = 0;
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(_it);
    if (_bind === -1) {
      break;
    } else {
      const _Some = _bind;
      const _ch = _Some;
      const x = _ch - 48 | 0;
      if (x >= 0 && (x <= 9 && n < 100000000)) {
        n = (Math.imul(n, 10) | 0) + x | 0;
      } else {
        return -1;
      }
      continue;
    }
  }
  return n;
}
function _M0FP45local14pg_2dlockcheck3src6parser11parse__type(sql, ts) {
  const raw = _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, ts);
  const first = _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokensE(_M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(ts, 0), (t) => t.norm), "");
  let _tmp;
  let _p;
  _L: {
    _L$2: {
      const _p$2 = ts.len;
      const _p$3 = ts.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          if (_p$5.text === "[") {
            _p = true;
            break _L$2;
          }
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = false;
      break _L;
    }
    _tmp = _p;
  }
  if (_tmp) {
    return new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType5Named(raw);
  }
  if (first === "varchar" || first === "character" && _M0FP45local14pg_2dlockcheck3src6parser3has(ts, "varying")) {
    const n = _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokeniE(_M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5lexer5TokenE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(ts), (t) => _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 3)), (t) => _M0FP45local14pg_2dlockcheck3src6parser7decimal(t.text));
    return _M0MPC16option6Option10unwrap__orGbE(_M0MPC16option6Option3mapGibE(n, (v) => v <= 0), false) ? new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType5Named(raw) : new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType7Varchar(n);
  } else {
    if (ts.len === 1) {
      switch (first) {
        case "text": {
          return _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Text__;
        }
        case "inet": {
          return _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Inet__;
        }
        case "cidr": {
          return _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType4Cidr__;
        }
        default: {
          return new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType5Named(raw);
        }
      }
    } else {
      return new _M0DTP45local14pg_2dlockcheck3src6parser10ColumnType5Named(raw);
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src6parser11token__pair(ts, a, b) {
  let found = false;
  const _bind = ts.len;
  const _bind$2 = ts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const t = _bind$2[i];
      if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(t, a) && _M0MPC16option6Option10unwrap__orGbE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokenbE(_M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(ts, i + 1 | 0), (x) => _M0FP45local14pg_2dlockcheck3src6parser7keyword(x, b)), false)) {
        found = true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return found;
}
function _M0FP45local14pg_2dlockcheck3src6parser10constraint(sql, c, inline_col) {
  const start = c.pos;
  let name;
  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "constraint")) {
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      name = _ok._0;
    } else {
      return _bind;
    }
  } else {
    name = "";
  }
  let kind;
  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "primary")) {
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "key");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    kind = 0;
  } else {
    if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "unique")) {
      kind = 1;
    } else {
      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "foreign")) {
        const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "key");
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        kind = 2;
      } else {
        if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "references")) {
          c.pos = c.pos - 1 | 0;
          kind = 2;
        } else {
          if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "check")) {
            kind = 3;
          } else {
            if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "not")) {
              const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "null");
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _ok._0;
              } else {
                return _bind;
              }
              kind = 4;
            } else {
              return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser10ConstraintRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Expected constraint kind"));
            }
          }
        }
      }
    }
  }
  let columns = _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGsRPB5ArrayGsEE(inline_col, (x) => new _M0TPB5ArrayGsE([x], 1)), new _M0TPB5ArrayGsE([], 0));
  let parent = undefined;
  let check_column = undefined;
  let using_index = undefined;
  if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(kind, 3)) {
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
    let body;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      body = _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(body, "CHECK");
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
    let _tmp;
    if (body.len === 4) {
      let _tmp$2;
      if (1 >= body.len) {
        $panic();
      }
      if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(body.buf[1], "is")) {
        let _tmp$3;
        if (2 >= body.len) {
          $panic();
        }
        if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(body.buf[2], "not")) {
          let _tmp$4;
          if (3 >= body.len) {
            $panic();
          }
          if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(body.buf[3], "null")) {
            let _tmp$5;
            if (0 >= body.len) {
              $panic();
            }
            if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(body.buf[0].kind, 0)) {
              _tmp$5 = true;
            } else {
              if (0 >= body.len) {
                $panic();
              }
              _tmp$5 = _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(body.buf[0].kind, 1);
            }
            _tmp$4 = _tmp$5;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      if (0 >= body.len) {
        $panic();
      }
      check_column = body.buf[0].norm;
    }
  } else {
    if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(kind, 4)) {
      if (inline_col === undefined) {
        const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          return _bind;
        }
        columns = new _M0TPB5ArrayGsE([_tmp], 1);
      } else {
        const _Some = inline_col;
        const _col = _Some;
        columns = new _M0TPB5ArrayGsE([_col], 1);
      }
      check_column = _M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(columns, 0);
    } else {
      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "(") {
        const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          return _bind;
        }
        const _bind$2 = _M0FP45local14pg_2dlockcheck3src6parser5names(_tmp);
        let _tmp$2;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp$2 = _ok._0;
        } else {
          return _bind$2;
        }
        columns = _tmp$2;
      }
    }
  }
  if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(kind, 2)) {
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "references");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
    let _tmp;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp = _ok._0;
    } else {
      return _bind$2;
    }
    parent = _tmp;
    if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "(") {
      const _bind$3 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
  }
  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "using")) {
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "index");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
    let _tmp;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp = _ok._0;
    } else {
      return _bind$2;
    }
    using_index = _tmp;
  }
  const rest = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c);
  const not_valid = _M0FP45local14pg_2dlockcheck3src6parser11token__pair(rest, "not", "valid");
  const enforced = !_M0FP45local14pg_2dlockcheck3src6parser11token__pair(rest, "not", "enforced");
  let _tmp;
  if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(kind, 1) || (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(kind, 0) || _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(kind, 2))) {
    let _tmp$2;
    const _p = columns;
    if (_p.len === 0) {
      _tmp$2 = _M0IPC16option6OptionPB2Eq5equalGRP45local14pg_2dlockcheck3src6parser4NameE(using_index, undefined);
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser10ConstraintRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Constraint columns or USING INDEX missing"));
  }
  c.pos = c.ts.len;
  const _tmp$2 = columns;
  const _tmp$3 = parent;
  const _tmp$4 = using_index;
  const _tmp$5 = check_column;
  const _bind = c.ts;
  const _bind$2 = _bind.len;
  const _bind$3 = start < 0 ? 0 : start > _bind$2 ? _bind$2 : start;
  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser10ConstraintRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0TP45local14pg_2dlockcheck3src6parser10Constraint(name, kind, _tmp$2, _tmp$3, not_valid, enforced, _tmp$4, _tmp$5, _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(_bind.buf, _bind$3, _bind$2)))));
}
function _M0FP45local14pg_2dlockcheck3src6parser6column(sql, ts) {
  const c = new _M0TP45local14pg_2dlockcheck3src6parser6Cursor(ts, 0);
  const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
  let name;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    name = _ok._0;
  } else {
    return _bind;
  }
  const start = c.pos;
  let depth = 0;
  while (true) {
    if (c.pos < ts.len) {
      const s = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c);
      if (depth === 0 && _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["default", "not", "null", "constraint", "primary", "unique", "references", "check", "generated"], 9), s)) {
        break;
      }
      if (s === "(" || s === "[") {
        depth = depth + 1 | 0;
      }
      if (s === ")" || s === "]") {
        depth = depth - 1 | 0;
      }
      c.pos = c.pos + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start === c.pos) {
    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Column type missing"));
  }
  const _bind$2 = c.pos;
  const _bind$3 = ts.len;
  const _bind$4 = start < 0 ? 0 : start > _bind$3 ? _bind$3 : start;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
  const type_tokens = _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(ts.buf, _bind$4, _bind$5 > _bind$4 ? _bind$5 : _bind$4));
  const type_sql = _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, type_tokens);
  const serial = _M0FP45local14pg_2dlockcheck3src6parser16is__serial__type(type_tokens);
  let default_expr = undefined;
  let not_null = false;
  let generated = false;
  const constraints = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser10ConstraintE([], 0);
  while (true) {
    if (c.pos < ts.len) {
      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "default")) {
        const a = c.pos;
        let dep = 0;
        while (true) {
          if (c.pos < ts.len) {
            const s = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c);
            if (dep === 0 && (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["not", "null", "constraint", "primary", "unique", "references", "check", "generated"], 8), s) && c.pos > a)) {
              break;
            }
            if (s === "(") {
              dep = dep + 1 | 0;
            }
            if (s === ")") {
              dep = dep - 1 | 0;
            }
            c.pos = c.pos + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (a === c.pos) {
          return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("DEFAULT expression missing"));
        }
        const _bind$6 = c.pos;
        const _bind$7 = ts.len;
        const _bind$8 = a < 0 ? 0 : a > _bind$7 ? _bind$7 : a;
        const _bind$9 = _bind$6 < 0 ? 0 : _bind$6 > _bind$7 ? _bind$7 : _bind$6;
        const expr_tokens = _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(ts.buf, _bind$8, _bind$9 > _bind$8 ? _bind$9 : _bind$8));
        const _bind$10 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(expr_tokens, "DEFAULT");
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        default_expr = _M0FP45local14pg_2dlockcheck3src6parser21expression__with__raw(expr_tokens, _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, expr_tokens));
      } else {
        if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "not")) {
          const _bind$6 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "null");
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          not_null = true;
        } else {
          if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "null")) {
          } else {
            if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "generated")) {
              generated = true;
              const always = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "always");
              if (!always) {
                const _bind$6 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "by");
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _ok._0;
                } else {
                  return _bind$6;
                }
                const _bind$7 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "default");
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _ok._0;
                } else {
                  return _bind$7;
                }
              }
              const _bind$6 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "as");
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _ok._0;
              } else {
                return _bind$6;
              }
              if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "identity")) {
                if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "(") {
                  const _bind$7 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
                  if (_bind$7.$tag === 1) {
                    const _ok = _bind$7;
                    _ok._0;
                  } else {
                    return _bind$7;
                  }
                }
              } else {
                if (!always) {
                  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Expected IDENTITY after GENERATED BY DEFAULT AS"));
                }
                const _bind$7 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
                let _tmp;
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _tmp = _ok._0;
                } else {
                  return _bind$7;
                }
                const _bind$8 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(_tmp, "GENERATED");
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _ok._0;
                } else {
                  return _bind$8;
                }
                if (!_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "stored")) {
                  _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "virtual");
                }
              }
            } else {
              const rest = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c);
              let end = rest.len;
              let kind_at;
              if (0 >= rest.len) {
                $panic();
              }
              if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(rest.buf[0], "constraint")) {
                kind_at = 2;
              } else {
                kind_at = 0;
              }
              let dep = 0;
              const _bind$6 = rest.len;
              const _bind$7 = rest.buf;
              let _tmp = 0;
              while (true) {
                const i = _tmp;
                if (i < _bind$6) {
                  const t = _bind$7[i];
                  if (t.text === "(") {
                    dep = dep + 1 | 0;
                  }
                  if (t.text === ")") {
                    dep = dep - 1 | 0;
                  }
                  let _tmp$2;
                  if (i > kind_at) {
                    let _tmp$3;
                    if (dep === 0) {
                      let _tmp$4;
                      if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 0)) {
                        let _tmp$5;
                        if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["constraint", "primary", "unique", "references", "check", "generated"], 6), t.norm)) {
                          _tmp$5 = true;
                        } else {
                          let _tmp$6;
                          let _tmp$7;
                          if (t.norm === "default") {
                            const _bind$8 = i - 1 | 0;
                            if (_bind$8 < 0 || _bind$8 >= rest.len) {
                              $panic();
                            }
                            const _p = rest.buf[_bind$8].norm;
                            const _p$2 = "set";
                            _tmp$7 = !(_p === _p$2);
                          } else {
                            _tmp$7 = false;
                          }
                          if (_tmp$7) {
                            _tmp$6 = true;
                          } else {
                            _tmp$6 = t.norm === "not" && _M0MPC16option6Option10unwrap__orGbE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokenbE(_M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(rest, i + 1 | 0), (x) => _M0FP45local14pg_2dlockcheck3src6parser7keyword(x, "null")), false);
                          }
                          _tmp$5 = _tmp$6;
                        }
                        _tmp$4 = _tmp$5;
                      } else {
                        _tmp$4 = false;
                      }
                      _tmp$3 = _tmp$4;
                    } else {
                      _tmp$3 = false;
                    }
                    _tmp$2 = _tmp$3;
                  } else {
                    _tmp$2 = false;
                  }
                  if (_tmp$2) {
                    end = i;
                    break;
                  }
                  _tmp = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const _bind$8 = end;
              const _bind$9 = rest.len;
              const _bind$10 = _bind$8 < 0 ? 0 : _bind$8 > _bind$9 ? _bind$9 : _bind$8;
              const part = new _M0TP45local14pg_2dlockcheck3src6parser6Cursor(_M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(rest.buf, 0, _bind$10)), 0);
              const _bind$11 = _M0FP45local14pg_2dlockcheck3src6parser10constraint(sql, part, name);
              let _tmp$2;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _tmp$2 = _ok._0;
              } else {
                return _bind$11;
              }
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(constraints, _tmp$2);
              c.pos = c.pos + end | 0;
            }
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0TP45local14pg_2dlockcheck3src6parser6Column(name, _M0FP45local14pg_2dlockcheck3src6parser11parse__type(sql, type_tokens), type_sql, default_expr, not_null, generated, serial, constraints));
}
function _M0FP45local14pg_2dlockcheck3src6parser5alter(sql, ts) {
  const c = new _M0TP45local14pg_2dlockcheck3src6parser6Cursor(ts, 0);
  const raw_all = _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, ts);
  let kind;
  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "add")) {
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["constraint", "foreign", "check", "unique", "primary", "not"], 6), _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c))) {
      const _bind = _M0FP45local14pg_2dlockcheck3src6parser10constraint(sql, c, undefined);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        return _bind;
      }
      kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction13AddConstraint(_tmp);
    } else {
      _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "column");
      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "if")) {
        const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "not");
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "exists");
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
      }
      const _bind = _M0FP45local14pg_2dlockcheck3src6parser6column(sql, _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c));
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        return _bind;
      }
      kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction9AddColumn(_tmp);
    }
  } else {
    if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "drop")) {
      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "constraint")) {
        if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "if")) {
          const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "exists");
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          return _bind;
        }
        kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction14DropConstraint(_tmp);
      } else {
        _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "column");
        if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "if")) {
          const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "exists");
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
        let _tmp;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _tmp = _ok._0;
        } else {
          return _bind;
        }
        kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10DropColumn(_tmp);
      }
    } else {
      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "alter")) {
        _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "column");
        const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
        let col;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          col = _ok._0;
        } else {
          return _bind;
        }
        if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "set")) {
          if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "not")) {
            const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "null");
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
            kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10SetNotNull(col);
          } else {
            if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "default")) {
              const expr_tokens = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c);
              const _bind$2 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(expr_tokens, "DEFAULT");
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10SetDefault(col, _M0FP45local14pg_2dlockcheck3src6parser21expression__with__raw(expr_tokens, _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, expr_tokens)));
            } else {
              if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "data")) {
                const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "type");
                if (_bind$2.$tag === 1) {
                  const _ok = _bind$2;
                  _ok._0;
                } else {
                  return _bind$2;
                }
                const t = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c);
                const _p = t.len;
                const _p$2 = t.buf;
                let _tmp;
                let _tmp$2 = 0;
                while (true) {
                  const _p$3 = _tmp$2;
                  if (_p$3 < _p) {
                    const _p$4 = _p$2[_p$3];
                    if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(_p$4, "using")) {
                      _tmp = _p$3;
                      break;
                    }
                    _tmp$2 = _p$3 + 1 | 0;
                    continue;
                  } else {
                    _tmp = undefined;
                    break;
                  }
                }
                const end = _M0MPC16option6Option10unwrap__orGiE(_tmp, t.len);
                if (end < t.len) {
                  const _bind$3 = end + 1 | 0;
                  const _bind$4 = t.len;
                  const _bind$5 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
                  const _bind$6 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(_M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(t.buf, _bind$5, _bind$4)), "USING");
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    _ok._0;
                  } else {
                    return _bind$6;
                  }
                }
                const _bind$3 = t.len;
                const _bind$4 = end < 0 ? 0 : end > _bind$3 ? _bind$3 : end;
                kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction7SetType(col, _M0FP45local14pg_2dlockcheck3src6parser11parse__type(sql, _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(t.buf, 0, _bind$4))), _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, t), end < t.len);
              } else {
                kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11OtherAction(raw_all);
              }
            }
          }
        } else {
          if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "drop")) {
            if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "not")) {
              const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "null");
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11DropNotNull(col);
            } else {
              const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "default");
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction10SetDefault(col, undefined);
            }
          } else {
            if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "type")) {
              const t = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c);
              const _p = t.len;
              const _p$2 = t.buf;
              let _tmp;
              let _tmp$2 = 0;
              while (true) {
                const _p$3 = _tmp$2;
                if (_p$3 < _p) {
                  const _p$4 = _p$2[_p$3];
                  if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(_p$4, "using")) {
                    _tmp = _p$3;
                    break;
                  }
                  _tmp$2 = _p$3 + 1 | 0;
                  continue;
                } else {
                  _tmp = undefined;
                  break;
                }
              }
              const end = _M0MPC16option6Option10unwrap__orGiE(_tmp, t.len);
              if (end < t.len) {
                const _bind$2 = end + 1 | 0;
                const _bind$3 = t.len;
                const _bind$4 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
                const _bind$5 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(_M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(t.buf, _bind$4, _bind$3)), "USING");
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _ok._0;
                } else {
                  return _bind$5;
                }
              }
              const _bind$2 = t.len;
              const _bind$3 = end < 0 ? 0 : end > _bind$2 ? _bind$2 : end;
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction7SetType(col, _M0FP45local14pg_2dlockcheck3src6parser11parse__type(sql, _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(t.buf, 0, _bind$3))), _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, t), end < t.len);
            } else {
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11OtherAction(raw_all);
            }
          }
        }
      } else {
        if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "validate")) {
          const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "constraint");
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
          const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
          let name;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            name = _ok._0;
          } else {
            return _bind$2;
          }
          if (c.pos !== ts.len) {
            return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Unexpected suffix after VALIDATE CONSTRAINT"));
          }
          kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction18ValidateConstraint(name);
        } else {
          if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "rename")) {
            if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "to")) {
              const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
              let _tmp;
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _tmp = _ok._0;
              } else {
                return _bind;
              }
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11RenameTable(_tmp);
            } else {
              _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "column");
              const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
              let old;
              if (_bind.$tag === 1) {
                const _ok = _bind;
                old = _ok._0;
              } else {
                return _bind;
              }
              const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "to");
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
              const _bind$3 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
              let _tmp;
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp = _ok._0;
              } else {
                return _bind$3;
              }
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction12RenameColumn(old, _tmp);
            }
          } else {
            if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "attach" || _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "detach") {
              const op = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c);
              c.pos = c.pos + 1 | 0;
              const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "partition");
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _ok._0;
              } else {
                return _bind;
              }
              const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
              let n;
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                n = _ok._0;
              } else {
                return _bind$2;
              }
              let action;
              if (op === "attach") {
                if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "default")) {
                  action = _M0FP45local14pg_2dlockcheck3src6parser5alterN6constrS2644;
                } else {
                  const _bind$3 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "for");
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                  const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "values");
                  if (_bind$4.$tag === 1) {
                    const _ok = _bind$4;
                    _ok._0;
                  } else {
                    return _bind$4;
                  }
                  if (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["from", "in", "with"], 3), _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c))) {
                    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Unsupported ATTACH PARTITION bound"));
                  }
                  c.pos = ts.len;
                  action = _M0FP45local14pg_2dlockcheck3src6parser5alterN6constrS2645;
                }
              } else {
                action = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "finalize") ? _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp8Finalize__ : _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "concurrently") ? _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp18DetachConcurrently__ : _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Detach__;
              }
              if (c.pos !== ts.len) {
                return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Unsupported partition operation suffix"));
              }
              kind = new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction9Partition(action, n);
            } else {
              kind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "enable" || _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "disable" ? new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction7Trigger(raw_all) : new _M0DTP45local14pg_2dlockcheck3src6parser11AlterAction11OtherAction(raw_all);
            }
          }
        }
      }
    }
  }
  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser6ActionRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0TP45local14pg_2dlockcheck3src6parser6Action(kind, raw_all, _M0FP45local14pg_2dlockcheck3src6parser4span(ts)));
}
function _M0FP45local14pg_2dlockcheck3src6parser11parse__stmt(sql, ts) {
  const c = new _M0TP45local14pg_2dlockcheck3src6parser6Cursor(ts, 0);
  const head = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c);
  c.pos = c.pos + 1 | 0;
  if (head === "") {
    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6constrS2674);
  }
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          _L$5: {
            switch (head) {
              case "begin": {
                return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_M0DTP45local14pg_2dlockcheck3src6parser4Stmt5Begin__);
              }
              case "start": {
                const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "transaction");
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
                return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_M0DTP45local14pg_2dlockcheck3src6parser4Stmt5Begin__);
              }
              case "commit": {
                break _L$5;
              }
              case "end": {
                break _L$5;
              }
              case "rollback": {
                break _L$4;
              }
              case "abort": {
                break _L$4;
              }
              case "savepoint": {
                const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
                let _tmp;
                if (_bind$2.$tag === 1) {
                  const _ok = _bind$2;
                  _tmp = _ok._0;
                } else {
                  return _bind$2;
                }
                return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9Savepoint(_tmp));
              }
              case "release": {
                _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "savepoint");
                const _bind$3 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
                let _tmp$2;
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  _tmp$2 = _ok._0;
                } else {
                  return _bind$3;
                }
                return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt7Release(_tmp$2));
              }
              case "set": {
                break _L$3;
              }
              case "reset": {
                break _L$3;
              }
              case "create": {
                const unique = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "unique");
                _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "temp") || (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "temporary") || _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "unlogged"));
                if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "table")) {
                  const conditional = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "if");
                  if (conditional) {
                    const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "not");
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                    const _bind$5 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "exists");
                    if (_bind$5.$tag === 1) {
                      const _ok = _bind$5;
                      _ok._0;
                    } else {
                      return _bind$5;
                    }
                  }
                  const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
                  let table;
                  if (_bind$4.$tag === 1) {
                    const _ok = _bind$4;
                    table = _ok._0;
                  } else {
                    return _bind$4;
                  }
                  const _bind$5 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
                  let body;
                  if (_bind$5.$tag === 1) {
                    const _ok = _bind$5;
                    body = _ok._0;
                  } else {
                    return _bind$5;
                  }
                  const columns = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ColumnE([], 0);
                  const constraints = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser10ConstraintE([], 0);
                  const _bind$6 = _M0FP45local14pg_2dlockcheck3src6parser5split(body);
                  let _bind$7;
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    _bind$7 = _ok._0;
                  } else {
                    return _bind$6;
                  }
                  const _bind$8 = _bind$7.len;
                  const _bind$9 = _bind$7.buf;
                  let _tmp$3 = 0;
                  while (true) {
                    const _ = _tmp$3;
                    if (_ < _bind$8) {
                      const part = _bind$9[_];
                      const pc = new _M0TP45local14pg_2dlockcheck3src6parser6Cursor(part, 0);
                      if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["constraint", "primary", "unique", "foreign", "check"], 5), _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(pc))) {
                        const _bind$10 = _M0FP45local14pg_2dlockcheck3src6parser10constraint(sql, pc, undefined);
                        let _tmp$4;
                        if (_bind$10.$tag === 1) {
                          const _ok = _bind$10;
                          _tmp$4 = _ok._0;
                        } else {
                          return _bind$10;
                        }
                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(constraints, _tmp$4);
                      } else {
                        const _bind$10 = _M0FP45local14pg_2dlockcheck3src6parser6column(sql, part);
                        let _tmp$4;
                        if (_bind$10.$tag === 1) {
                          const _ok = _bind$10;
                          _tmp$4 = _ok._0;
                        } else {
                          return _bind$10;
                        }
                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(columns, _tmp$4);
                      }
                      _tmp$3 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt11CreateTable(table, columns, constraints, _M0FP45local14pg_2dlockcheck3src6parser3has(_M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c), "partition"), conditional));
                } else {
                  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "index")) {
                    const concurrent = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "concurrently");
                    const conditional = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "if");
                    if (conditional) {
                      const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "not");
                      if (_bind$4.$tag === 1) {
                        const _ok = _bind$4;
                        _ok._0;
                      } else {
                        return _bind$4;
                      }
                      const _bind$5 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "exists");
                      if (_bind$5.$tag === 1) {
                        const _ok = _bind$5;
                        _ok._0;
                      } else {
                        return _bind$5;
                      }
                    }
                    let name;
                    if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "on") {
                      if (conditional) {
                        return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("IF NOT EXISTS requires an explicit index name"));
                      }
                      name = new _M0TP45local14pg_2dlockcheck3src6parser4Name(new _M0TPB5ArrayGsE([], 0));
                    } else {
                      const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
                      let ident;
                      if (_bind$4.$tag === 1) {
                        const _ok = _bind$4;
                        ident = _ok._0;
                      } else {
                        return _bind$4;
                      }
                      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === ".") {
                        return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Qualify the indexed table, not the index name"));
                      }
                      name = new _M0TP45local14pg_2dlockcheck3src6parser4Name(new _M0TPB5ArrayGsE([ident], 1));
                    }
                    const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "on");
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                    _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "only");
                    const _bind$5 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
                    let table;
                    if (_bind$5.$tag === 1) {
                      const _ok = _bind$5;
                      table = _ok._0;
                    } else {
                      return _bind$5;
                    }
                    if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "using")) {
                      const _bind$6 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
                      if (_bind$6.$tag === 1) {
                        const _ok = _bind$6;
                        _ok._0;
                      } else {
                        return _bind$6;
                      }
                    }
                    const _bind$6 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
                    let _tmp$3;
                    if (_bind$6.$tag === 1) {
                      const _ok = _bind$6;
                      _tmp$3 = _ok._0;
                    } else {
                      return _bind$6;
                    }
                    const _bind$7 = _M0FP45local14pg_2dlockcheck3src6parser5split(_tmp$3);
                    let parts;
                    if (_bind$7.$tag === 1) {
                      const _ok = _bind$7;
                      parts = _ok._0;
                    } else {
                      return _bind$7;
                    }
                    if (parts.len === 0) {
                      return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Index column list is empty"));
                    }
                    const _bind$8 = parts.len;
                    const _bind$9 = parts.buf;
                    let _tmp$4 = 0;
                    while (true) {
                      const _ = _tmp$4;
                      if (_ < _bind$8) {
                        const part = _bind$9[_];
                        const _bind$10 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(part, "INDEX");
                        if (_bind$10.$tag === 1) {
                          const _ok = _bind$10;
                          _ok._0;
                        } else {
                          return _bind$10;
                        }
                        _tmp$4 = _ + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    const _p = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(parts.len);
                    const _p$2 = parts.len;
                    const _p$3 = parts.buf;
                    let _tmp$5 = 0;
                    while (true) {
                      const _p$4 = _tmp$5;
                      if (_p$4 < _p$2) {
                        const _p$5 = _p$3[_p$4];
                        if (0 >= _p$5.len) {
                          $panic();
                        }
                        const _p$6 = _p$5.buf[0].norm;
                        _p.buf[_p$4] = _p$6;
                        _tmp$5 = _p$4 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    const columns = _p;
                    let simple;
                    let _p$4;
                    _L$6: {
                      _L$7: {
                        const _p$5 = parts.len;
                        const _p$6 = parts.buf;
                        let _tmp$6 = 0;
                        while (true) {
                          const _p$7 = _tmp$6;
                          if (_p$7 < _p$5) {
                            const _p$8 = _p$6[_p$7];
                            let _tmp$7;
                            if (_p$8.len === 1) {
                              let _tmp$8;
                              if (0 >= _p$8.len) {
                                $panic();
                              }
                              if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(_p$8.buf[0].kind, 0)) {
                                _tmp$8 = true;
                              } else {
                                if (0 >= _p$8.len) {
                                  $panic();
                                }
                                _tmp$8 = _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(_p$8.buf[0].kind, 1);
                              }
                              _tmp$7 = _tmp$8;
                            } else {
                              _tmp$7 = false;
                            }
                            if (!_tmp$7) {
                              _p$4 = false;
                              break _L$7;
                            }
                            _tmp$6 = _p$7 + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        simple = true;
                        break _L$6;
                      }
                      simple = _p$4;
                    }
                    const tail = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c);
                    const _p$5 = tail.len;
                    const _p$6 = tail.buf;
                    let _bind$10;
                    let _tmp$6 = 0;
                    while (true) {
                      const _p$7 = _tmp$6;
                      if (_p$7 < _p$5) {
                        const _p$8 = _p$6[_p$7];
                        if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(_p$8, "where")) {
                          _bind$10 = _p$7;
                          break;
                        }
                        _tmp$6 = _p$7 + 1 | 0;
                        continue;
                      } else {
                        _bind$10 = undefined;
                        break;
                      }
                    }
                    if (_bind$10 === undefined) {
                    } else {
                      const _Some = _bind$10;
                      const _wi = _Some;
                      const _bind$11 = _wi + 1 | 0;
                      const _bind$12 = tail.len;
                      const _bind$13 = _bind$11 < 0 ? 0 : _bind$11 > _bind$12 ? _bind$12 : _bind$11;
                      const _bind$14 = _M0FP45local14pg_2dlockcheck3src6parser14validate__expr(_M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(tail.buf, _bind$13, _bind$12)), "WHERE");
                      if (_bind$14.$tag === 1) {
                        const _ok = _bind$14;
                        _ok._0;
                      } else {
                        return _bind$14;
                      }
                    }
                    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt11CreateIndex(new _M0TP45local14pg_2dlockcheck3src6parser8IndexDef(name, table, columns, concurrent, conditional, unique, _M0FP45local14pg_2dlockcheck3src6parser3has(tail, "where"), simple)));
                  } else {
                    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt(head));
                  }
                }
              }
              case "alter": {
                if (!_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "table")) {
                  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt(head));
                } else {
                  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "if")) {
                    const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "exists");
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                  }
                  _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "only");
                  const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
                  let table;
                  if (_bind$4.$tag === 1) {
                    const _ok = _bind$4;
                    table = _ok._0;
                  } else {
                    return _bind$4;
                  }
                  const _bind$5 = _M0FP45local14pg_2dlockcheck3src6parser5split(_M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c));
                  let parts;
                  if (_bind$5.$tag === 1) {
                    const _ok = _bind$5;
                    parts = _ok._0;
                  } else {
                    return _bind$5;
                  }
                  if (parts.len === 0) {
                    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("ALTER action missing"));
                  }
                  let _bind$6;
                  let _p;
                  _L$6: {
                    _L$7: {
                      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(parts.len);
                      const _p$3 = parts.len;
                      const _p$4 = parts.buf;
                      let _tmp$3 = 0;
                      while (true) {
                        const _p$5 = _tmp$3;
                        if (_p$5 < _p$3) {
                          const _p$6 = _p$4[_p$5];
                          const _bind$7 = _M0FP45local14pg_2dlockcheck3src6parser5alter(sql, _p$6);
                          let _p$7;
                          if (_bind$7.$tag === 1) {
                            const _ok = _bind$7;
                            _p$7 = _ok._0;
                          } else {
                            const _err = _bind$7;
                            _p = _err._0;
                            break _L$7;
                          }
                          _p$2.buf[_p$5] = _p$7;
                          _tmp$3 = _p$5 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      _bind$6 = new _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ActionERP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_p$2);
                      break _L$6;
                    }
                    _bind$6 = new _M0DTPC16result6ResultGRPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ActionERP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(_p);
                  }
                  let actions;
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    actions = _ok._0;
                  } else {
                    return _bind$6;
                  }
                  let _tmp$3;
                  if (actions.len > 1) {
                    let _tmp$4;
                    let _p$2;
                    _L$7: {
                      _L$8: {
                        const _p$3 = actions.len;
                        const _p$4 = actions.buf;
                        let _tmp$5 = 0;
                        while (true) {
                          const _p$5 = _tmp$5;
                          if (_p$5 < _p$3) {
                            const _p$6 = _p$4[_p$5];
                            const _p$7 = _p$6.kind;
                            let _tmp$6;
                            if (_p$7.$tag === 11) {
                              _tmp$6 = true;
                            } else {
                              _tmp$6 = false;
                            }
                            if (_tmp$6) {
                              _p$2 = true;
                              break _L$8;
                            }
                            _tmp$5 = _p$5 + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _tmp$4 = false;
                        break _L$7;
                      }
                      _tmp$4 = _p$2;
                    }
                    _tmp$3 = _tmp$4;
                  } else {
                    _tmp$3 = false;
                  }
                  if (_tmp$3) {
                    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("A partition operation must be a separate ALTER TABLE"));
                  }
                  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt10AlterTable(table, actions));
                }
              }
              case "drop": {
                const index = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "index");
                if (!index && !_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "table")) {
                  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt(head));
                } else {
                  const concurrent = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "concurrently");
                  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "if")) {
                    const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "exists");
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                  }
                  const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
                  let _tmp$3;
                  if (_bind$4.$tag === 1) {
                    const _ok = _bind$4;
                    _tmp$3 = _ok._0;
                  } else {
                    return _bind$4;
                  }
                  const tables = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser4NameE([_tmp$3], 1);
                  while (true) {
                    if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, ",")) {
                      const _bind$5 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
                      let _tmp$4;
                      if (_bind$5.$tag === 1) {
                        const _ok = _bind$5;
                        _tmp$4 = _ok._0;
                      } else {
                        return _bind$5;
                      }
                      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(tables, _tmp$4);
                      continue;
                    } else {
                      break;
                    }
                  }
                  if (index) {
                    _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "cascade") || _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "restrict");
                    if (c.pos !== ts.len) {
                      return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Unsupported DROP INDEX suffix"));
                    }
                    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9DropIndex(tables, concurrent));
                  } else {
                    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9DropTable(tables));
                  }
                }
              }
              case "update": {
                break _L$2;
              }
              case "insert": {
                break _L$2;
              }
              case "delete": {
                break _L$2;
              }
              case "lock": {
                _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "table");
                _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "only");
                const _bind$4 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
                let _tmp$3;
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _tmp$3 = _ok._0;
                } else {
                  return _bind$4;
                }
                const tables = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser4NameE([_tmp$3], 1);
                while (true) {
                  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, ",")) {
                    const _bind$5 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
                    let _tmp$4;
                    if (_bind$5.$tag === 1) {
                      const _ok = _bind$5;
                      _tmp$4 = _ok._0;
                    } else {
                      return _bind$5;
                    }
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(tables, _tmp$4);
                    continue;
                  } else {
                    break;
                  }
                }
                const _bind$5 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "in");
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _ok._0;
                } else {
                  return _bind$5;
                }
                const modes = new _M0TPB5ArrayGsE([], 0);
                while (true) {
                  let _tmp$4;
                  if (c.pos < ts.len) {
                    const _p = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c);
                    const _p$2 = "mode";
                    _tmp$4 = !(_p === _p$2);
                  } else {
                    _tmp$4 = false;
                  }
                  if (_tmp$4) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(modes, _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c));
                    c.pos = c.pos + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                const _bind$6 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor6expect(c, "mode");
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _ok._0;
                } else {
                  return _bind$6;
                }
                return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt4Lock(tables, _M0MPC15array5Array4joinGsE(modes, _M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6recordS2677)));
              }
              case "vacuum": {
                break _L;
              }
              case "cluster": {
                break _L;
              }
              case "truncate": {
                break _L;
              }
              case "reindex": {
                break _L;
              }
              default: {
                return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt9OtherStmt(head));
              }
            }
          }
          return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_M0DTP45local14pg_2dlockcheck3src6parser4Stmt6Commit__);
        }
        _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "work") || _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "transaction");
        if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "to")) {
          _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "savepoint");
          const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
          let _tmp;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp = _ok._0;
          } else {
            return _bind;
          }
          return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt10RollbackTo(_tmp));
        } else {
          return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(_M0DTP45local14pg_2dlockcheck3src6parser4Stmt8Rollback__);
        }
      }
      const is_local = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "local");
      _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "session");
      const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5ident(c);
      let name;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        name = _ok._0;
      } else {
        return _bind;
      }
      _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "=");
      _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "to");
      return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt7Setting(name, _M0FP45local14pg_2dlockcheck3src6parser13slice__tokens(sql, _M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c)), is_local, head === "reset"));
    }
    _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "into") || _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "from");
    _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "only");
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt3Dml(head, _tmp));
  }
  let full = false;
  let option_cc = -1;
  if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c) === "(") {
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor5group(c);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0FP45local14pg_2dlockcheck3src6parser5split(_tmp);
    let _bind$3;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _bind$3 = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const option = _bind$5[_];
        if (option.len === 0) {
          return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Empty maintenance option"));
        }
        if (0 >= option.len) {
          $panic();
        }
        const key = option.buf[0].norm;
        if (head === "reindex" && key === "concurrently" || head === "vacuum" && key === "full") {
          const value = _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokensE(_M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(option, 1), (t) => _M0MPC16string6String12replace__all(_M0MPC16string6String9to__lower(t.norm), _M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6recordS2675, _M0FP45local14pg_2dlockcheck3src6parser11parse__stmtN6recordS2676)), "true");
          let on;
          switch (value) {
            case "true": {
              on = true;
              break;
            }
            case "on": {
              on = true;
              break;
            }
            case "1": {
              on = true;
              break;
            }
            case "yes": {
              on = true;
              break;
            }
            case "false": {
              on = false;
              break;
            }
            case "off": {
              on = false;
              break;
            }
            case "0": {
              on = false;
              break;
            }
            case "no": {
              on = false;
              break;
            }
            default: {
              return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Expected a boolean maintenance option"));
            }
          }
          if (key === "full") {
            full = on;
          } else {
            option_cc = on;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (head === "vacuum") {
      full = _M0FP45local14pg_2dlockcheck3src6parser3has(_M0MP45local14pg_2dlockcheck3src6parser6Cursor4rest(c), "full");
    }
  }
  if (head === "reindex") {
    const scope = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c);
    if (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["index", "table", "schema", "system", "database"], 5), scope)) {
      return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Expected REINDEX scope"));
    }
    c.pos = c.pos + 1 | 0;
    const concurrent = _M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, "concurrently") || _M0MPC16option6Option10unwrap__orGbE(option_cc, false);
    let targets;
    if (c.pos < ts.len) {
      const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        return _bind;
      }
      targets = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser4NameE([_tmp], 1);
    } else {
      if (scope === "database" || scope === "system") {
        targets = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser4NameE([], 0);
      } else {
        return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("Missing REINDEX target"));
      }
    }
    if (c.pos !== ts.len) {
      return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE3Err(new _M0DTPC15error5Error60local_2fpg_2dlockcheck_2fsrc_2fparser_2eParseError_2eInvalid("REINDEX accepts a single target"));
    }
    return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt11Maintenance(head, targets, concurrent, full));
  }
  while (true) {
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["full", "verbose", "analyze", "concurrently", "table", "index", "only"], 7), _M0MP45local14pg_2dlockcheck3src6parser6Cursor4peek(c))) {
      c.pos = c.pos + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tables = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser4NameE([], 0);
  if (c.pos < ts.len) {
    const _bind = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(tables, _tmp);
    while (true) {
      if (_M0MP45local14pg_2dlockcheck3src6parser6Cursor3eat(c, ",")) {
        const _bind$2 = _M0MP45local14pg_2dlockcheck3src6parser6Cursor4name(c);
        let _tmp$2;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp$2 = _ok._0;
        } else {
          return _bind$2;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(tables, _tmp$2);
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0DTPC16result6ResultGRP45local14pg_2dlockcheck3src6parser4StmtRP45local14pg_2dlockcheck3src6parser10ParseErrorE2Ok(new _M0DTP45local14pg_2dlockcheck3src6parser4Stmt11Maintenance(head, tables, false, full));
}
function _M0FP45local14pg_2dlockcheck3src6parser5parse(sql) {
  const lexed = _M0FP45local14pg_2dlockcheck3src5lexer3lex(sql);
  const _p = lexed.diagnostics;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic(_p$6.message, _p$6.span);
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const diagnostics = _p$2;
  const statements = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser9StatementE([], 0);
  let start = 0;
  const ts = lexed.tokens;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i <= ts.len) {
      let _tmp$3;
      if (i === ts.len) {
        _tmp$3 = true;
      } else {
        let _tmp$4;
        if (i < 0 || i >= ts.len) {
          $panic();
        }
        if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(ts.buf[i].kind, 4)) {
          if (i < 0 || i >= ts.len) {
            $panic();
          }
          _tmp$4 = ts.buf[i].text === ";";
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      }
      if (_tmp$3) {
        if (start < i) {
          const _bind = start;
          const _bind$2 = ts.len;
          const _bind$3 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
          const _bind$4 = i < 0 ? 0 : i > _bind$2 ? _bind$2 : i;
          const part = _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src5lexer5TokenE(ts.buf, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3));
          const loc = _M0FP45local14pg_2dlockcheck3src6parser4span(part);
          const raw = _M0FP45local14pg_2dlockcheck3src6common5slice(sql, loc.start_offset, loc.end_offset);
          let kind;
          let _try_err;
          _L: {
            _L$2: {
              const _bind$5 = _M0FP45local14pg_2dlockcheck3src6parser5split(part);
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _ok._0;
              } else {
                const _err = _bind$5;
                _try_err = _err._0;
                break _L$2;
              }
              const _bind$6 = _M0FP45local14pg_2dlockcheck3src6parser11parse__stmt(sql, part);
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                kind = _ok._0;
              } else {
                const _err = _bind$6;
                _try_err = _err._0;
                break _L$2;
              }
              break _L;
            }
            const _Invalid = _try_err;
            const _msg = _Invalid._0;
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(diagnostics, new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic(_msg, loc));
            kind = _M0FP45local14pg_2dlockcheck3src6parser5parseN6constrS2757;
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(statements, new _M0TP45local14pg_2dlockcheck3src6parser9Statement(kind, raw, loc));
        }
        start = i + 1 | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP45local14pg_2dlockcheck3src6parser6Parsed(statements, diagnostics);
}
function _M0FP45local14pg_2dlockcheck3src6parser25render__index__concurrent(sql) {
  const ts = _M0FP45local14pg_2dlockcheck3src5lexer3lex(sql).tokens;
  const _p = ts.len;
  const _p$2 = ts.buf;
  let found;
  let _tmp = 0;
  while (true) {
    const _p$3 = _tmp;
    if (_p$3 < _p) {
      const _p$4 = _p$2[_p$3];
      if (_M0FP45local14pg_2dlockcheck3src6parser7keyword(_p$4, "index")) {
        found = _p$3;
        break;
      }
      _tmp = _p$3 + 1 | 0;
      continue;
    } else {
      found = undefined;
      break;
    }
  }
  if (found === undefined) {
    return "";
  } else {
    const _Some = found;
    const _i = _Some;
    if (_i < 0 || _i >= ts.len) {
      $panic();
    }
    const cut = ts.buf[_i].span.end_offset;
    return `${_M0FP45local14pg_2dlockcheck3src6common5slice(sql, 0, cut)} CONCURRENTLY${_M0FP45local14pg_2dlockcheck3src6common5slice(sql, cut, sql.length)}`;
  }
}
function _M0FP45local14pg_2dlockcheck3src6parser12has__keyword(sql, word) {
  return _M0FP45local14pg_2dlockcheck3src6parser3has(_M0FP45local14pg_2dlockcheck3src5lexer3lex(sql).tokens, word);
}
function _M0FP45local14pg_2dlockcheck3src6parser14reindex__scope(sql) {
  const ts = _M0FP45local14pg_2dlockcheck3src5lexer3lex(sql).tokens;
  let depth = 0;
  const _bind = ts.len;
  const _bind$2 = ts.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const t = _bind$2[i];
      _L: {
        if (i === 0) {
          break _L;
        }
        if (t.text === "(") {
          depth = depth + 1 | 0;
          break _L;
        }
        if (t.text === ")") {
          depth = depth - 1 | 0;
          break _L;
        }
        if (depth === 0) {
          return _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t.kind, 0) ? t.norm : "";
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return "";
}
function _M0MP45local14pg_2dlockcheck3src6parser4Name3sql(self) {
  const _p = self.parts;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = `\"${_M0MPC16string6String12replace__all(_p$6, _M0MP45local14pg_2dlockcheck3src6parser4Name3sqlN6recordS2797, _M0MP45local14pg_2dlockcheck3src6parser4Name3sqlN6recordS2798)}\"`;
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array4joinGsE(_p$2, _M0MP45local14pg_2dlockcheck3src6parser4Name3sqlN6recordS2799);
}
function _M0MP45local14pg_2dlockcheck3src6parser4Name3key(self, schema) {
  if (self.parts.len === 1) {
    const _bind = self.parts;
    if (0 >= _bind.len) {
      $panic();
    }
    return _M0MP45local14pg_2dlockcheck3src6parser4Name3sql(new _M0TP45local14pg_2dlockcheck3src6parser4Name(new _M0TPB5ArrayGsE([schema, _bind.buf[0]], 2)));
  } else {
    return _M0MP45local14pg_2dlockcheck3src6parser4Name3sql(self);
  }
}
function _M0MP45local14pg_2dlockcheck3src6parser9Statement3tag(self) {
  const _bind = self.kind;
  switch (_bind.$tag) {
    case 0: {
      return "BEGIN";
    }
    case 1: {
      return "COMMIT";
    }
    case 2: {
      return "ROLLBACK";
    }
    case 3: {
      return "SAVEPOINT";
    }
    case 4: {
      return "RELEASE";
    }
    case 5: {
      return "ROLLBACK TO";
    }
    case 6: {
      return "SET";
    }
    case 7: {
      return "CREATE TABLE";
    }
    case 8: {
      return "ALTER TABLE";
    }
    case 9: {
      return "CREATE INDEX";
    }
    case 10: {
      return "DROP INDEX";
    }
    case 11: {
      return "DROP TABLE";
    }
    case 12: {
      const _Maintenance = _bind;
      const _k = _Maintenance._0;
      return _M0MPC16string6String9to__upper(_k);
    }
    case 13: {
      const _Dml = _bind;
      const _k$2 = _Dml._0;
      return _M0MPC16string6String9to__upper(_k$2);
    }
    case 14: {
      return "LOCK";
    }
    default: {
      const _OtherStmt = _bind;
      const _h = _OtherStmt._0;
      return `OTHER ${_h}`;
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src5locks5names() {
  return new _M0TPB5ArrayGsE(["AccessShare", "RowShare", "RowExclusive", "ShareUpdateExclusive", "Share", "ShareRowExclusive", "Exclusive", "AccessExclusive"], 8);
}
function _M0FP45local14pg_2dlockcheck3src5locks8conflict(a, b) {
  if (a < 0 || (a > 7 || (b < 0 || b > 7))) {
    return false;
  }
  let masks_buf = [128, 192, 240, 248, 236, 252, 254, 255];
  let masks_len = 8;
  if (a < 0 || a >= masks_len) {
    $panic();
  }
  return (masks_buf[a] & 1 << b) !== 0;
}
function _M0FP45local14pg_2dlockcheck3src5locks4mode(s) {
  switch (s) {
    case "access share": {
      return 0;
    }
    case "row share": {
      return 1;
    }
    case "row exclusive": {
      return 2;
    }
    case "share update exclusive": {
      return 3;
    }
    case "share": {
      return 4;
    }
    case "share row exclusive": {
      return 5;
    }
    case "exclusive": {
      return 6;
    }
    default: {
      return 7;
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src5locks12action__lock(a, pg) {
  switch (a.$tag) {
    case 7: {
      return 3;
    }
    case 6: {
      const _AddConstraint = a;
      const _c = _AddConstraint._0;
      return _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 2) ? 5 : 7;
    }
    case 11: {
      const _Partition = a;
      const _x = _Partition._0;
      switch (_x.$tag) {
        case 2: {
          return pg >= 14 ? 3 : 7;
        }
        case 3: {
          return pg >= 14 ? 3 : 7;
        }
        case 0: {
          return pg >= 12 ? 3 : 7;
        }
        default: {
          return 7;
        }
      }
    }
    case 12: {
      return 5;
    }
    default: {
      return 7;
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src5locks15request__parent(out, c) {
  if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 2)) {
    const _bind = c.parent;
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _parent = _Some;
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, { _0: _parent, _1: 5 });
      return;
    }
  } else {
    return;
  }
}
function _M0FP45local14pg_2dlockcheck3src5locks8requests(s, pg) {
  const _bind = s.kind;
  switch (_bind.$tag) {
    case 7: {
      const _CreateTable = _bind;
      const _n = _CreateTable._0;
      const _cols = _CreateTable._1;
      const _cons = _CreateTable._2;
      const out = new _M0TPB5ArrayGURP45local14pg_2dlockcheck3src6parser4NameiEE([{ _0: _n, _1: 7 }], 1);
      const _bind$2 = _cons.len;
      const _bind$3 = _cons.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const c = _bind$3[_];
          _M0FP45local14pg_2dlockcheck3src5locks15request__parent(out, c);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = _cols.len;
      const _bind$5 = _cols.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const col = _bind$5[_];
          const _bind$6 = col.constraints;
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$7) {
              const c = _bind$8[_$2];
              _M0FP45local14pg_2dlockcheck3src5locks15request__parent(out, c);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return out;
    }
    case 8: {
      const _AlterTable = _bind;
      const _n$2 = _AlterTable._0;
      const _actions = _AlterTable._1;
      const out$2 = new _M0TPB5ArrayGURP45local14pg_2dlockcheck3src6parser4NameiEE([], 0);
      const _bind$6 = _actions.len;
      const _bind$7 = _actions.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$6) {
          const a = _bind$7[_];
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out$2, { _0: _n$2, _1: _M0FP45local14pg_2dlockcheck3src5locks12action__lock(a.kind, pg) });
          const _bind$8 = a.kind;
          switch (_bind$8.$tag) {
            case 6: {
              const _AddConstraint = _bind$8;
              const _c = _AddConstraint._0;
              _M0FP45local14pg_2dlockcheck3src5locks15request__parent(out$2, _c);
              break;
            }
            case 0: {
              const _AddColumn = _bind$8;
              const _col = _AddColumn._0;
              const _bind$9 = _col.constraints;
              const _bind$10 = _bind$9.len;
              const _bind$11 = _bind$9.buf;
              let _tmp$4 = 0;
              while (true) {
                const _$2 = _tmp$4;
                if (_$2 < _bind$10) {
                  const c = _bind$11[_$2];
                  _M0FP45local14pg_2dlockcheck3src5locks15request__parent(out$2, c);
                  _tmp$4 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              break;
            }
            case 11: {
              const _Partition = _bind$8;
              const _p = _Partition._1;
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out$2, { _0: _p, _1: 7 });
              break;
            }
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return out$2;
    }
    case 9: {
      const _CreateIndex = _bind;
      const _i = _CreateIndex._0;
      return new _M0TPB5ArrayGURP45local14pg_2dlockcheck3src6parser4NameiEE([{ _0: _i.table, _1: _i.concurrent ? 3 : 4 }], 1);
    }
    case 10: {
      const _DropIndex = _bind;
      const _ns = _DropIndex._0;
      const _cc = _DropIndex._1;
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_ns.len);
      const _p$2 = _ns.len;
      const _p$3 = _ns.buf;
      let _tmp$4 = 0;
      while (true) {
        const _p$4 = _tmp$4;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = { _0: _p$5, _1: _cc ? 3 : 7 };
          _p.buf[_p$4] = _p$6;
          _tmp$4 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p;
    }
    case 11: {
      const _DropTable = _bind;
      const _ns$2 = _DropTable._0;
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_ns$2.len);
      const _p$5 = _ns$2.len;
      const _p$6 = _ns$2.buf;
      let _tmp$5 = 0;
      while (true) {
        const _p$7 = _tmp$5;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = { _0: _p$8, _1: 7 };
          _p$4.buf[_p$7] = _p$9;
          _tmp$5 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p$4;
    }
    case 12: {
      const _Maintenance = _bind;
      const _k = _Maintenance._0;
      const _ns$3 = _Maintenance._1;
      const _cc$2 = _Maintenance._2;
      const _full = _Maintenance._3;
      const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_ns$3.len);
      const _p$8 = _ns$3.len;
      const _p$9 = _ns$3.buf;
      let _tmp$6 = 0;
      while (true) {
        const _p$10 = _tmp$6;
        if (_p$10 < _p$8) {
          const _p$11 = _p$9[_p$10];
          const _p$12 = { _0: _p$11, _1: _k === "vacuum" && !_full || _k === "reindex" && _cc$2 ? 3 : 7 };
          _p$7.buf[_p$10] = _p$12;
          _tmp$6 = _p$10 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p$7;
    }
    case 13: {
      const _Dml = _bind;
      const _n$3 = _Dml._1;
      return new _M0TPB5ArrayGURP45local14pg_2dlockcheck3src6parser4NameiEE([{ _0: _n$3, _1: 2 }], 1);
    }
    case 14: {
      const _Lock = _bind;
      const _ns$4 = _Lock._0;
      const _m = _Lock._1;
      const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_ns$4.len);
      const _p$11 = _ns$4.len;
      const _p$12 = _ns$4.buf;
      let _tmp$7 = 0;
      while (true) {
        const _p$13 = _tmp$7;
        if (_p$13 < _p$11) {
          const _p$14 = _p$12[_p$13];
          const _p$15 = { _0: _p$14, _1: _M0FP45local14pg_2dlockcheck3src5locks4mode(_m) };
          _p$10.buf[_p$13] = _p$15;
          _tmp$7 = _p$13 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p$10;
    }
    default: {
      return new _M0TPB5ArrayGURP45local14pg_2dlockcheck3src6parser4NameiEE([], 0);
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src5locks12matrix__json() {
  const _tmp = { _0: "names", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(_M0FP45local14pg_2dlockcheck3src5locks5names()) };
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(8);
  let _tmp$2 = 0;
  while (true) {
    const _p$2 = _tmp$2;
    if (_p$2 < 8) {
      const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(8);
      let _tmp$3 = 0;
      while (true) {
        const _p$4 = _tmp$3;
        if (_p$4 < 8) {
          const _p$5 = _M0FP45local14pg_2dlockcheck3src5locks8conflict(_p$2, _p$4);
          const _p$6 = _p$5 ? "true" : "false";
          _p$3.buf[_p$4] = _p$6;
          _tmp$3 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$4 = _M0FP45local14pg_2dlockcheck3src6common3arr(_p$3);
      _p.buf[_p$2] = _p$4;
      _tmp$2 = _p$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp, { _0: "matrix", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(_p) }, { _0: "operations", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(new _M0TPB5ArrayGsE(["SELECT", "SELECT FOR UPDATE", "INSERT / UPDATE / DELETE", "AUTOVACUUM / CONCURRENT INDEX"], 4)) }], 3));
}
function _M0FP45local14pg_2dlockcheck3src5locks11queue__json(lock, long_sec, timeout) {
  const _p = long_sec > 0 ? long_sec : 0;
  const end = Math.imul(_p < 30 ? _p : 30, 1000) | 0;
  const blocked = lock === 7 && end > 1000;
  const limit = _M0MPC16option6Option10unwrap__orGiE(timeout, 0);
  let release;
  if (blocked && limit > 0) {
    const _p$2 = 1000 + (limit < 1800000 ? limit : 1800000) | 0;
    release = end < _p$2 ? end : _p$2;
  } else {
    release = end;
  }
  const timed_out = blocked && (limit > 0 && (1000 + limit | 0) < end);
  const _p$2 = release - 1200 | 0;
  const wait = _p$2 > 0 ? _p$2 : 0;
  const events = new _M0TPB5ArrayGsE([], 0);
  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(events, _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_M0FP45local14pg_2dlockcheck3src5locks11queue__jsonN5tupleS2898, { _0: "until_ms", _1: _M0FP45local14pg_2dlockcheck3src6common3num(end) }, { _0: "actor", _1: _M0FP45local14pg_2dlockcheck3src6common5quote("long_query") }, { _0: "state", _1: _M0FP45local14pg_2dlockcheck3src6common5quote("holding AccessShare") }], 4)));
  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(events, _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_M0FP45local14pg_2dlockcheck3src5locks11queue__jsonN5tupleS2899, { _0: "until_ms", _1: _M0FP45local14pg_2dlockcheck3src6common3num(blocked ? release : 1000) }, { _0: "actor", _1: _M0FP45local14pg_2dlockcheck3src6common5quote("migration") }, { _0: "state", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(blocked ? "waiting AccessExclusive" : "no AccessShare conflict") }], 4)));
  if (blocked && release > 1200) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < 8) {
        const t = 1200 + (Math.imul(i, 200) | 0) | 0;
        if (t < release) {
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(events, _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "at_ms", _1: _M0FP45local14pg_2dlockcheck3src6common3num(t) }, { _0: "until_ms", _1: _M0FP45local14pg_2dlockcheck3src6common3num(release) }, { _0: "actor", _1: _M0FP45local14pg_2dlockcheck3src6common5quote((i % 2 | 0) === 0 ? "SELECT" : "INSERT") }, { _0: "state", _1: _M0FP45local14pg_2dlockcheck3src6common5quote("queued behind conflicting waiter") }], 4)));
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "model", _1: _M0FP45local14pg_2dlockcheck3src6common5quote("Illustrative conflict queue; not a workload forecast") }, { _0: "migration_timed_out", _1: timed_out ? "true" : "false" }, { _0: "queue_release_ms", _1: _M0FP45local14pg_2dlockcheck3src6common3num(blocked ? release : 0) }, { _0: "max_following_wait_ms", _1: _M0FP45local14pg_2dlockcheck3src6common3num(blocked ? wait : 0) }, { _0: "release_cause", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(timed_out ? "lock_timeout" : blocked ? "long query ends; migration work follows" : "no modeled queue") }, { _0: "events", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(events) }], 6));
}
function _M0MP45local14pg_2dlockcheck3src7catalog4Data5clone(d) {
  return new _M0TP45local14pg_2dlockcheck3src7catalog4Data(_M0MPC15array5Array4copyGUssEE(d.partitions), _M0MPC15array5Array4copyGUssEE(d.tables), _M0MPC15array5Array4copyGUssEE(d.indexes), _M0MPC15array5Array4copyGUssEE(d.checks), _M0MPC15array5Array4copyGUssEE(d.dropped_checks), d.session_lock, d.local_lock, d.session_statement, d.local_statement, d.schema, d.local_schema);
}
function _M0FP45local14pg_2dlockcheck3src7catalog7initial() {
  return new _M0TP45local14pg_2dlockcheck3src7catalog5State(new _M0TP45local14pg_2dlockcheck3src7catalog4Data(new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog13PartitionLinkE([], 0), new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5TableE([], 0), new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5IndexE([], 0), new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5CheckE([], 0), new _M0TPB5ArrayGUssEE([], 0), undefined, undefined, undefined, undefined, "public", undefined), false, 0, new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog4HeldE([], 0), new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5FrameE([], 0), undefined, new _M0TPB5ArrayGsE([], 0), false);
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State6schema(s) {
  return _M0MPC16option6Option10unwrap__orGsE(s.data.local_schema, s.data.schema);
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n) {
  return _M0MP45local14pg_2dlockcheck3src6parser4Name3key(n, _M0MP45local14pg_2dlockcheck3src7catalog5State6schema(s));
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State13lock__timeout(s) {
  const _bind = s.data.local_lock;
  if (_bind === undefined) {
    return s.data.session_lock;
  } else {
    const _Some = _bind;
    const _v = _Some;
    return _v;
  }
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State18statement__timeout(s) {
  const _bind = s.data.local_statement;
  if (_bind === undefined) {
    return s.data.session_statement;
  } else {
    const _Some = _bind;
    const _v = _Some;
    return _v;
  }
}
function _M0FP45local14pg_2dlockcheck3src7catalog7timeout(raw) {
  const r = _M0MPC16string6String9to__lower(_M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined)), _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2925, _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2926), _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2927, _M0FP45local14pg_2dlockcheck3src7catalog7timeoutN6recordS2928));
  let i = 0;
  while (true) {
    if (i < r.length && (_M0FP45local14pg_2dlockcheck3src6common4unit(r, i) >= 48 && _M0FP45local14pg_2dlockcheck3src6common4unit(r, i) <= 57)) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (i === 0) {
    return undefined;
  }
  const n = _M0FP45local14pg_2dlockcheck3src6parser7decimal(_M0FP45local14pg_2dlockcheck3src6common5slice(r, 0, i));
  const unit = _M0FP45local14pg_2dlockcheck3src6common5slice(r, i, r.length);
  let factor;
  switch (unit) {
    case "": {
      factor = 1;
      break;
    }
    case "ms": {
      factor = 1;
      break;
    }
    case "s": {
      factor = 1000;
      break;
    }
    case "min": {
      factor = 60000;
      break;
    }
    case "h": {
      factor = 3600000;
      break;
    }
    default: {
      factor = 0;
    }
  }
  return n < 0 || (factor === 0 || n > (2147483647 / factor | 0)) ? undefined : Math.imul(n, factor) | 0;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State5frame(s, name) {
  return new _M0TP45local14pg_2dlockcheck3src7catalog5Frame(name, _M0MP45local14pg_2dlockcheck3src7catalog4Data5clone(s.data), _M0MPC15array5Array4copyGUssEE(s.created), _M0MPC15array5Array4copyGUssEE(s.held), _M0MPC15array5Array4copyGUssEE(s.ddl), s.dml);
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State7restore(s, f) {
  s.data = _M0MP45local14pg_2dlockcheck3src7catalog4Data5clone(f.data);
  s.created = _M0MPC15array5Array4copyGUssEE(f.created);
  s.held = _M0MPC15array5Array4copyGUssEE(f.held);
  s.ddl = _M0MPC15array5Array4copyGUssEE(f.ddl);
  s.dml = f.dml;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State9start__tx(s) {
  s.tx_start = _M0MP45local14pg_2dlockcheck3src7catalog5State5frame(s, "$tx");
  s.in_tx = true;
  s.tx_index = s.tx_index + 1 | 0;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State9clear__tx(s) {
  s.in_tx = false;
  s.created = new _M0TPB5ArrayGsE([], 0);
  s.held = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog4HeldE([], 0);
  s.frames = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5FrameE([], 0);
  s.tx_start = undefined;
  s.ddl = new _M0TPB5ArrayGsE([], 0);
  s.dml = false;
  s.data.local_lock = undefined;
  s.data.local_statement = undefined;
  s.data.local_schema = undefined;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State7is__new(s, n) {
  return s.in_tx && _M0MPC15array5Array8containsGsE(s.created, _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n));
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State16partitioned__key(s, key) {
  const _p = s.data.tables;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (_p$5.key === key && _p$5.partitioned) {
        return true;
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State11partitioned(s, n) {
  return _M0MP45local14pg_2dlockcheck3src7catalog5State16partitioned__key(s, _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n));
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State18partitioned__index(s, n) {
  const key = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n);
  const _p = s.data.indexes;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (_p$5.key === key && _M0MP45local14pg_2dlockcheck3src7catalog5State16partitioned__key(s, _p$5.table)) {
        return true;
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State23has__default__partition(s, n) {
  const key = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n);
  const _p = s.data.partitions;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (_p$5.parent === key && _p$5.is_default) {
        return true;
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State5table(s, n) {
  const k = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n);
  return _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src7catalog5TableE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(s.data.tables), (t) => t.key === k);
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State12column__type(s, n, col) {
  return _M0MPC16option6Option4bindGRP45local14pg_2dlockcheck3src7catalog5TableRP45local14pg_2dlockcheck3src6parser10ColumnTypeE(_M0MP45local14pg_2dlockcheck3src7catalog5State5table(s, n), (t) => _M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser6ColumnRP45local14pg_2dlockcheck3src6parser10ColumnTypeE(_M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src6parser6ColumnE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(t.columns), (c) => c.name === col), (c) => c.typ));
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State17proved__not__null(s, n, col) {
  const k = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n);
  const _p = s.data.checks;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (_p$5.table === k && (_M0IPC16option6OptionPB2Eq5equalGsE(_p$5.column, col) && _p$5.validated)) {
        return true;
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State20same__tx__constraint(s, n, name) {
  if (s.in_tx) {
    const _p = s.data.checks;
    let _tmp;
    let _p$2;
    _L: {
      _L$2: {
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$5 = _tmp$2;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            if (_p$6.table === _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n) && (_p$6.name === name && (_p$6.added_tx === s.tx_index && !_p$6.validated))) {
              _p$2 = true;
              break _L$2;
            }
            _tmp$2 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = false;
        break _L;
      }
      _tmp = _p$2;
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State13index__covers(s, n, cols) {
  const _p = s.data.indexes;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      let _tmp$2;
      if (_p$5.table === _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n)) {
        let _tmp$3;
        if (_p$5.usable) {
          let _tmp$4;
          if (cols.len > 0) {
            let _tmp$5;
            if (_p$5.columns.len >= cols.len) {
              const _p$6 = _p$5.columns;
              const _p$7 = cols.len;
              const _p$8 = _p$6.len;
              const _p$9 = _p$7 < 0 ? 0 : _p$7 > _p$8 ? _p$8 : _p$7;
              _tmp$5 = _M0IPC15array5ArrayPB2Eq5equalGsE(_M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGsE(_p$6.buf, 0, _p$9)), cols);
            } else {
              _tmp$5 = false;
            }
            _tmp$4 = _tmp$5;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        return true;
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State10held__mode(s) {
  let m = 0;
  const _bind = s.held;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const h = _bind$3[_];
      const _bind$4 = h.modes;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const l = _bind$6[_$2];
          const _p = m;
          m = _p > l ? _p : l;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State4hold(s, key, m) {
  const _p = s.held;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let found;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (_p$5.table === key) {
        found = _p$4;
        break;
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      found = undefined;
      break;
    }
  }
  if (found === undefined) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.held, new _M0TP45local14pg_2dlockcheck3src7catalog4Held(key, new _M0TPB5ArrayGiE([m], 1)));
  } else {
    const _Some = found;
    const _i = _Some;
    const _bind = s.held;
    if (_i < 0 || _i >= _bind.len) {
      $panic();
    }
    const h = _bind.buf[_i];
    if (!_M0MPC15array5Array8containsGiE(h.modes, m)) {
      const _bind$2 = s.held;
      const _bind$3 = new _M0TP45local14pg_2dlockcheck3src7catalog4Held(key, _M0IPC15array5ArrayPB3Add3addGiE(h.modes, new _M0TPB5ArrayGiE([m], 1)));
      if (_i < 0 || _i >= _bind$2.len) {
        $panic();
      }
      _bind$2.buf[_i] = _bind$3;
    }
  }
  if (m >= 4 && (!_M0MPC15array5Array8containsGsE(s.created, key) && !_M0MPC15array5Array8containsGsE(s.ddl, key))) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.ddl, key);
    return;
  } else {
    return;
  }
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State15add__constraint(s, n, c) {
  const k = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n);
  const _p = c.name;
  const _p$2 = "";
  if (!(_p === _p$2)) {
    const _tmp = s.data;
    const _p$3 = s.data.dropped_checks;
    const _p$4 = new _M0TPB5ArrayGUssEE([], 0);
    const _p$5 = _p$3.len;
    const _p$6 = _p$3.buf;
    let _tmp$2;
    let _tmp$3 = 0;
    while (true) {
      const _p$7 = _tmp$3;
      if (_p$7 < _p$5) {
        const _p$8 = _p$6[_p$7];
        if (_M0IP016_24default__implPB2Eq10not__equalGUssEE(_p$8, { _0: k, _1: c.name })) {
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$4, _p$8);
        }
        _tmp$3 = _p$7 + 1 | 0;
        continue;
      } else {
        _tmp$2 = _p$4;
        break;
      }
    }
    _tmp.dropped_checks = _tmp$2;
  }
  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.data.checks, new _M0TP45local14pg_2dlockcheck3src7catalog5Check(k, c.name, c.check_column, !c.not_valid && c.enforced, c.enforced, s.in_tx ? s.tx_index : -1, c.kind));
  if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 1) || _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 0)) {
    if (_M0IPC16option6OptionPB2Eq5equalGRP45local14pg_2dlockcheck3src6parser4NameE(c.using_index, undefined)) {
      const _tmp = s.data.indexes;
      let _tmp$2;
      if (c.name === "") {
        _tmp$2 = `${k}#`;
      } else {
        let schema;
        if (n.parts.len >= 2) {
          const _bind = n.parts;
          const _bind$2 = n.parts.len - 2 | 0;
          if (_bind$2 < 0 || _bind$2 >= _bind.len) {
            $panic();
          }
          schema = _bind.buf[_bind$2];
        } else {
          schema = _M0MP45local14pg_2dlockcheck3src7catalog5State6schema(s);
        }
        _tmp$2 = _M0MP45local14pg_2dlockcheck3src6parser4Name3key(new _M0TP45local14pg_2dlockcheck3src6parser4Name(new _M0TPB5ArrayGsE([c.name], 1)), schema);
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_tmp, new _M0TP45local14pg_2dlockcheck3src7catalog5Index(_tmp$2, k, c.columns, true, c.name));
      return;
    } else {
      const _bind = c.using_index;
      if (_bind === undefined) {
        return;
      } else {
        const _Some = _bind;
        const _ix = _Some;
        const _tmp = s.data;
        const _p$3 = s.data.indexes;
        const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$3.len);
        const _p$5 = _p$3.len;
        const _p$6 = _p$3.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$7 = _tmp$2;
          if (_p$7 < _p$5) {
            const _p$8 = _p$6[_p$7];
            const _p$9 = _p$8.key === _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, _ix) ? new _M0TP45local14pg_2dlockcheck3src7catalog5Index(_p$8.key, _p$8.table, _p$8.columns, _p$8.usable, c.name) : _p$8;
            _p$4.buf[_p$7] = _p$9;
            _tmp$2 = _p$7 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp.indexes = _p$4;
        return;
      }
    }
  } else {
    return;
  }
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State5apply(s, st, pg) {
  const notes = new _M0TPB5ArrayGsE([], 0);
  if (s.in_tx) {
    const _bind = _M0FP45local14pg_2dlockcheck3src5locks8requests(st, pg);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const pair = _bind$3[_];
        const k = new _M0TPB8MutLocalGsE(_M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, pair._0));
        _L: {
          _L$2: {
            const _bind$4 = st.kind;
            switch (_bind$4.$tag) {
              case 10: {
                break _L$2;
              }
              case 12: {
                const _Maintenance = _bind$4;
                const _x = _Maintenance._0;
                if (_x === "reindex") {
                  break _L$2;
                }
                break;
              }
            }
            break _L;
          }
          const _bind$4 = _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src7catalog5IndexE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(s.data.indexes), (x) => x.key === k.val);
          if (_bind$4 === undefined) {
          } else {
            const _Some = _bind$4;
            const _ix = _Some;
            k.val = _ix.table;
          }
        }
        _M0MP45local14pg_2dlockcheck3src7catalog5State4hold(s, k.val, pair._1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let name;
  _L: {
    _L$2: {
      const _bind = st.kind;
      switch (_bind.$tag) {
        case 0: {
          if (s.in_tx) {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, "Nested BEGIN does not start a new PostgreSQL transaction");
          } else {
            _M0MP45local14pg_2dlockcheck3src7catalog5State9start__tx(s);
          }
          break;
        }
        case 1: {
          _M0MP45local14pg_2dlockcheck3src7catalog5State9clear__tx(s);
          break;
        }
        case 2: {
          const _bind$2 = s.tx_start;
          if (_bind$2 === undefined) {
          } else {
            const _Some = _bind$2;
            const _f = _Some;
            _M0MP45local14pg_2dlockcheck3src7catalog5State7restore(s, _f);
          }
          _M0MP45local14pg_2dlockcheck3src7catalog5State9clear__tx(s);
          break;
        }
        case 3: {
          const _Savepoint = _bind;
          const _name = _Savepoint._0;
          if (s.in_tx) {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.frames, _M0MP45local14pg_2dlockcheck3src7catalog5State5frame(s, _name));
          } else {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, "SAVEPOINT requires an explicit transaction");
          }
          break;
        }
        case 4: {
          const _Release = _bind;
          const _name$2 = _Release._0;
          name = _name$2;
          break _L$2;
        }
        case 5: {
          const _RollbackTo = _bind;
          const _name$3 = _RollbackTo._0;
          name = _name$3;
          break _L$2;
        }
        case 6: {
          const _Setting = _bind;
          const _name$4 = _Setting._0;
          const _value = _Setting._1;
          const _is_local = _Setting._2;
          const _reset = _Setting._3;
          if (_is_local && !s.in_tx) {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, "SET LOCAL outside a transaction has no lasting effect");
          } else {
            if (_name$4 === "lock_timeout" || _name$4 === "statement_timeout") {
              const v = _reset || _M0MPC16string6String9to__lower(_value) === "default" ? undefined : _M0FP45local14pg_2dlockcheck3src7catalog7timeout(_value);
              let _tmp;
              if (_M0IPC16option6OptionPB2Eq5equalGiE(v, undefined)) {
                let _tmp$2;
                if (!_reset) {
                  const _p = _M0MPC16string6String9to__lower(_value);
                  const _p$2 = "default";
                  _tmp$2 = !(_p === _p$2);
                } else {
                  _tmp$2 = false;
                }
                _tmp = _tmp$2;
              } else {
                _tmp = false;
              }
              if (_tmp) {
                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, "Invalid or unsupported timeout value");
              }
              if (_name$4 === "lock_timeout") {
                if (_is_local) {
                  s.data.local_lock = _M0MPC16option6Option10unwrap__orGiE(v, 0);
                } else {
                  s.data.session_lock = v;
                  s.data.local_lock = undefined;
                }
              } else {
                if (_is_local) {
                  s.data.local_statement = _M0MPC16option6Option10unwrap__orGiE(v, 0);
                } else {
                  s.data.session_statement = v;
                  s.data.local_statement = undefined;
                }
              }
            } else {
              if (_name$4 === "search_path") {
                const toks = _M0FP45local14pg_2dlockcheck3src5lexer3lex(_value).tokens;
                const schema = _reset ? "public" : _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5lexer5TokensE(_M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(toks, 0), (t) => _M0MPC16string6String12replace__all(t.norm, _M0MP45local14pg_2dlockcheck3src7catalog5State5applyN6recordS3021, _M0MP45local14pg_2dlockcheck3src7catalog5State5applyN6recordS3022)), "public");
                let _tmp;
                if (schema === "$user") {
                  _tmp = true;
                } else {
                  let _tmp$2;
                  let _p;
                  _L$3: {
                    _L$4: {
                      const _p$2 = toks.len;
                      const _p$3 = toks.buf;
                      let _tmp$3 = 0;
                      while (true) {
                        const _p$4 = _tmp$3;
                        if (_p$4 < _p$2) {
                          const _p$5 = _p$3[_p$4];
                          if (_p$5.text === ",") {
                            _p = true;
                            break _L$4;
                          }
                          _tmp$3 = _p$4 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      _tmp$2 = false;
                      break _L$3;
                    }
                    _tmp$2 = _p;
                  }
                  _tmp = _tmp$2;
                }
                if (_tmp) {
                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, "search_path uses first explicit schema; existence and $user cannot be resolved offline");
                }
                if (_is_local) {
                  s.data.local_schema = schema;
                } else {
                  s.data.schema = schema;
                  s.data.local_schema = undefined;
                }
              } else {
                if (_name$4 === "all" && _reset) {
                  s.data.session_lock = undefined;
                  s.data.local_lock = undefined;
                  s.data.session_statement = undefined;
                  s.data.local_statement = undefined;
                  s.data.schema = "public";
                  s.data.local_schema = undefined;
                }
              }
            }
          }
          break;
        }
        case 7: {
          const _CreateTable = _bind;
          const _n = _CreateTable._0;
          const _cols = _CreateTable._1;
          const _cons = _CreateTable._2;
          const _partitioned = _CreateTable._3;
          const _conditional = _CreateTable._4;
          const k = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, _n);
          const _bind$3 = _M0MP45local14pg_2dlockcheck3src7catalog5State5table(s, _n);
          if (_bind$3 === undefined) {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.data.tables, new _M0TP45local14pg_2dlockcheck3src7catalog5Table(k, _cols, _partitioned));
            if (s.in_tx && !_conditional) {
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.created, k);
              const _p = s.ddl;
              const _p$2 = new _M0TPB5ArrayGsE([], 0);
              const _p$3 = _p.len;
              const _p$4 = _p.buf;
              let _tmp;
              let _tmp$2 = 0;
              while (true) {
                const _p$5 = _tmp$2;
                if (_p$5 < _p$3) {
                  const _p$6 = _p$4[_p$5];
                  if (!(_p$6 === k)) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$2, _p$6);
                  }
                  _tmp$2 = _p$5 + 1 | 0;
                  continue;
                } else {
                  _tmp = _p$2;
                  break;
                }
              }
              s.ddl = _tmp;
            }
            if (_conditional) {
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, "IF NOT EXISTS does not prove a new table; no concurrency exemption");
            }
            const _bind$4 = _cons.len;
            const _bind$5 = _cons.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$4) {
                const c = _bind$5[_];
                _M0MP45local14pg_2dlockcheck3src7catalog5State15add__constraint(s, _n, c);
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$6 = _cols.len;
            const _bind$7 = _cols.buf;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$6) {
                const col = _bind$7[_];
                const _bind$8 = col.constraints;
                const _bind$9 = _bind$8.len;
                const _bind$10 = _bind$8.buf;
                let _tmp$3 = 0;
                while (true) {
                  const _$2 = _tmp$3;
                  if (_$2 < _bind$9) {
                    const c = _bind$10[_$2];
                    _M0MP45local14pg_2dlockcheck3src7catalog5State15add__constraint(s, _n, c);
                    _tmp$3 = _$2 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            if (!_conditional) {
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, "Table already exists in virtual catalog");
            }
          }
          break;
        }
        case 9: {
          const _CreateIndex = _bind;
          const _i = _CreateIndex._0;
          let schema;
          if (_i.table.parts.len >= 2) {
            const _bind$4 = _i.table.parts;
            const _bind$5 = _i.table.parts.len - 2 | 0;
            if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
              $panic();
            }
            schema = _bind$4.buf[_bind$5];
          } else {
            schema = _M0MP45local14pg_2dlockcheck3src7catalog5State6schema(s);
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.data.indexes, new _M0TP45local14pg_2dlockcheck3src7catalog5Index(_M0MP45local14pg_2dlockcheck3src6parser4Name3key(_i.name, schema), _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, _i.table), _i.columns, _i.simple && (!_i.partial && !_i.conditional), undefined));
          break;
        }
        case 10: {
          const _DropIndex = _bind;
          const _ns = _DropIndex._0;
          const _bind$4 = _ns.len;
          const _bind$5 = _ns.buf;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind$4) {
              const n = _bind$5[_];
              const _tmp$2 = s.data;
              const _p = s.data.indexes;
              const _p$2 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5IndexE([], 0);
              const _p$3 = _p.len;
              const _p$4 = _p.buf;
              let _tmp$3;
              let _tmp$4 = 0;
              while (true) {
                const _p$5 = _tmp$4;
                if (_p$5 < _p$3) {
                  const _p$6 = _p$4[_p$5];
                  const _p$7 = _p$6.key;
                  const _p$8 = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n);
                  if (!(_p$7 === _p$8)) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$2, _p$6);
                  }
                  _tmp$4 = _p$5 + 1 | 0;
                  continue;
                } else {
                  _tmp$3 = _p$2;
                  break;
                }
              }
              _tmp$2.indexes = _tmp$3;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case 11: {
          const _DropTable = _bind;
          const _ns$2 = _DropTable._0;
          const _bind$6 = _ns$2.len;
          const _bind$7 = _ns$2.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$6) {
              const n = _bind$7[_];
              const k$2 = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, n);
              const _tmp$3 = s.data;
              const _p = s.data.partitions;
              const _p$2 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog13PartitionLinkE([], 0);
              const _p$3 = _p.len;
              const _p$4 = _p.buf;
              let _tmp$4;
              let _tmp$5 = 0;
              while (true) {
                const _p$5 = _tmp$5;
                if (_p$5 < _p$3) {
                  const _p$6 = _p$4[_p$5];
                  let _tmp$6;
                  const _p$7 = _p$6.parent;
                  if (!(_p$7 === k$2)) {
                    const _p$8 = _p$6.child;
                    _tmp$6 = !(_p$8 === k$2);
                  } else {
                    _tmp$6 = false;
                  }
                  if (_tmp$6) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$2, _p$6);
                  }
                  _tmp$5 = _p$5 + 1 | 0;
                  continue;
                } else {
                  _tmp$4 = _p$2;
                  break;
                }
              }
              _tmp$3.partitions = _tmp$4;
              const _tmp$6 = s.data;
              const _p$5 = s.data.tables;
              const _p$6 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5TableE([], 0);
              const _p$7 = _p$5.len;
              const _p$8 = _p$5.buf;
              let _tmp$7;
              let _tmp$8 = 0;
              while (true) {
                const _p$9 = _tmp$8;
                if (_p$9 < _p$7) {
                  const _p$10 = _p$8[_p$9];
                  const _p$11 = _p$10.key;
                  if (!(_p$11 === k$2)) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$6, _p$10);
                  }
                  _tmp$8 = _p$9 + 1 | 0;
                  continue;
                } else {
                  _tmp$7 = _p$6;
                  break;
                }
              }
              _tmp$6.tables = _tmp$7;
              const _tmp$9 = s.data;
              const _p$9 = s.data.indexes;
              const _p$10 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5IndexE([], 0);
              const _p$11 = _p$9.len;
              const _p$12 = _p$9.buf;
              let _tmp$10;
              let _tmp$11 = 0;
              while (true) {
                const _p$13 = _tmp$11;
                if (_p$13 < _p$11) {
                  const _p$14 = _p$12[_p$13];
                  const _p$15 = _p$14.table;
                  if (!(_p$15 === k$2)) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$10, _p$14);
                  }
                  _tmp$11 = _p$13 + 1 | 0;
                  continue;
                } else {
                  _tmp$10 = _p$10;
                  break;
                }
              }
              _tmp$9.indexes = _tmp$10;
              const _tmp$12 = s.data;
              const _p$13 = s.data.checks;
              const _p$14 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5CheckE([], 0);
              const _p$15 = _p$13.len;
              const _p$16 = _p$13.buf;
              let _tmp$13;
              let _tmp$14 = 0;
              while (true) {
                const _p$17 = _tmp$14;
                if (_p$17 < _p$15) {
                  const _p$18 = _p$16[_p$17];
                  const _p$19 = _p$18.table;
                  if (!(_p$19 === k$2)) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$14, _p$18);
                  }
                  _tmp$14 = _p$17 + 1 | 0;
                  continue;
                } else {
                  _tmp$13 = _p$14;
                  break;
                }
              }
              _tmp$12.checks = _tmp$13;
              const _tmp$15 = s.data;
              const _p$17 = s.data.dropped_checks;
              const _p$18 = new _M0TPB5ArrayGUssEE([], 0);
              const _p$19 = _p$17.len;
              const _p$20 = _p$17.buf;
              let _tmp$16;
              let _tmp$17 = 0;
              while (true) {
                const _p$21 = _tmp$17;
                if (_p$21 < _p$19) {
                  const _p$22 = _p$20[_p$21];
                  const _p$23 = _p$22._0;
                  if (!(_p$23 === k$2)) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$18, _p$22);
                  }
                  _tmp$17 = _p$21 + 1 | 0;
                  continue;
                } else {
                  _tmp$16 = _p$18;
                  break;
                }
              }
              _tmp$15.dropped_checks = _tmp$16;
              const _p$21 = s.created;
              const _p$22 = new _M0TPB5ArrayGsE([], 0);
              const _p$23 = _p$21.len;
              const _p$24 = _p$21.buf;
              let _tmp$18;
              let _tmp$19 = 0;
              while (true) {
                const _p$25 = _tmp$19;
                if (_p$25 < _p$23) {
                  const _p$26 = _p$24[_p$25];
                  if (!(_p$26 === k$2)) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$22, _p$26);
                  }
                  _tmp$19 = _p$25 + 1 | 0;
                  continue;
                } else {
                  _tmp$18 = _p$22;
                  break;
                }
              }
              s.created = _tmp$18;
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case 8: {
          const _AlterTable = _bind;
          const _n$2 = _AlterTable._0;
          const _actions = _AlterTable._1;
          const _bind$8 = _actions.len;
          const _bind$9 = _actions.buf;
          let _tmp$3 = 0;
          while (true) {
            const _ = _tmp$3;
            if (_ < _bind$8) {
              const a = _bind$9[_];
              const k$2 = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, _n$2);
              const _bind$10 = a.kind;
              switch (_bind$10.$tag) {
                case 11: {
                  const _Partition = _bind$10;
                  const _op = _Partition._0;
                  const _part = _Partition._1;
                  const _bind$11 = _M0MP45local14pg_2dlockcheck3src7catalog5State5table(s, _n$2);
                  if (_bind$11 === undefined) {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.data.tables, new _M0TP45local14pg_2dlockcheck3src7catalog5Table(k$2, new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ColumnE([], 0), true));
                  }
                  const child = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, _part);
                  const _tmp$4 = s.data;
                  const _p = s.data.partitions;
                  const _p$2 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog13PartitionLinkE([], 0);
                  const _p$3 = _p.len;
                  const _p$4 = _p.buf;
                  let _tmp$5;
                  let _tmp$6 = 0;
                  while (true) {
                    const _p$5 = _tmp$6;
                    if (_p$5 < _p$3) {
                      const _p$6 = _p$4[_p$5];
                      let _tmp$7;
                      const _p$7 = _p$6.parent;
                      if (!(_p$7 === k$2)) {
                        _tmp$7 = true;
                      } else {
                        const _p$8 = _p$6.child;
                        _tmp$7 = !(_p$8 === child);
                      }
                      if (_tmp$7) {
                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$2, _p$6);
                      }
                      _tmp$6 = _p$5 + 1 | 0;
                      continue;
                    } else {
                      _tmp$5 = _p$2;
                      break;
                    }
                  }
                  _tmp$4.partitions = _tmp$5;
                  if (_op.$tag === 0) {
                    const _Attach = _op;
                    const _is_default = _Attach._0;
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.data.partitions, new _M0TP45local14pg_2dlockcheck3src7catalog13PartitionLink(k$2, child, _is_default));
                  }
                  break;
                }
                case 6: {
                  const _AddConstraint = _bind$10;
                  const _c = _AddConstraint._0;
                  _M0MP45local14pg_2dlockcheck3src7catalog5State15add__constraint(s, _n$2, _c);
                  break;
                }
                case 7: {
                  const _ValidateConstraint = _bind$10;
                  const _name$5 = _ValidateConstraint._0;
                  const _tmp$7 = s.data;
                  const _p$5 = s.data.checks;
                  const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$5.len);
                  const _p$7 = _p$5.len;
                  const _p$8 = _p$5.buf;
                  let _tmp$8 = 0;
                  while (true) {
                    const _p$9 = _tmp$8;
                    if (_p$9 < _p$7) {
                      const _p$10 = _p$8[_p$9];
                      const _p$11 = _p$10.table === k$2 && _p$10.name === _name$5 ? new _M0TP45local14pg_2dlockcheck3src7catalog5Check(_p$10.table, _p$10.name, _p$10.column, _p$10.enforced, _p$10.enforced, _p$10.added_tx, _p$10.kind) : _p$10;
                      _p$6.buf[_p$9] = _p$11;
                      _tmp$8 = _p$9 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$7.checks = _p$6;
                  break;
                }
                case 8: {
                  const _DropConstraint = _bind$10;
                  const _name$6 = _DropConstraint._0;
                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(s.data.dropped_checks, { _0: k$2, _1: _name$6 });
                  const _tmp$9 = s.data;
                  const _p$9 = s.data.checks;
                  const _p$10 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5CheckE([], 0);
                  const _p$11 = _p$9.len;
                  const _p$12 = _p$9.buf;
                  let _tmp$10;
                  let _tmp$11 = 0;
                  while (true) {
                    const _p$13 = _tmp$11;
                    if (_p$13 < _p$11) {
                      const _p$14 = _p$12[_p$13];
                      if (!(_p$14.table === k$2 && _p$14.name === _name$6)) {
                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$10, _p$14);
                      }
                      _tmp$11 = _p$13 + 1 | 0;
                      continue;
                    } else {
                      _tmp$10 = _p$10;
                      break;
                    }
                  }
                  _tmp$9.checks = _tmp$10;
                  const _tmp$12 = s.data;
                  const _p$13 = s.data.indexes;
                  const _p$14 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5IndexE([], 0);
                  const _p$15 = _p$13.len;
                  const _p$16 = _p$13.buf;
                  let _tmp$13;
                  let _tmp$14 = 0;
                  while (true) {
                    const _p$17 = _tmp$14;
                    if (_p$17 < _p$15) {
                      const _p$18 = _p$16[_p$17];
                      if (!(_p$18.table === k$2 && _M0IPC16option6OptionPB2Eq5equalGsE(_p$18.owner, _name$6))) {
                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$14, _p$18);
                      }
                      _tmp$14 = _p$17 + 1 | 0;
                      continue;
                    } else {
                      _tmp$13 = _p$14;
                      break;
                    }
                  }
                  _tmp$12.indexes = _tmp$13;
                  break;
                }
                case 0: {
                  const _AddColumn = _bind$10;
                  const _col = _AddColumn._0;
                  const _tmp$15 = s.data;
                  const _p$17 = s.data.tables;
                  const _p$18 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$17.len);
                  const _p$19 = _p$17.len;
                  const _p$20 = _p$17.buf;
                  let _tmp$16 = 0;
                  while (true) {
                    const _p$21 = _tmp$16;
                    if (_p$21 < _p$19) {
                      const _p$22 = _p$20[_p$21];
                      const _p$23 = _p$22.key === k$2 ? new _M0TP45local14pg_2dlockcheck3src7catalog5Table(_p$22.key, _M0IPC15array5ArrayPB3Add3addGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$22.columns, new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ColumnE([_col], 1)), _p$22.partitioned) : _p$22;
                      _p$18.buf[_p$21] = _p$23;
                      _tmp$16 = _p$21 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$15.tables = _p$18;
                  const _bind$12 = _col.constraints;
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$17 = 0;
                  while (true) {
                    const _$2 = _tmp$17;
                    if (_$2 < _bind$13) {
                      const c = _bind$14[_$2];
                      _M0MP45local14pg_2dlockcheck3src7catalog5State15add__constraint(s, _n$2, c);
                      _tmp$17 = _$2 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                case 1: {
                  const _DropColumn = _bind$10;
                  const _col$2 = _DropColumn._0;
                  const _tmp$18 = s.data;
                  const _p$21 = s.data.indexes;
                  const _p$22 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5IndexE([], 0);
                  const _p$23 = _p$21.len;
                  const _p$24 = _p$21.buf;
                  let _tmp$19;
                  let _tmp$20 = 0;
                  while (true) {
                    const _p$25 = _tmp$20;
                    if (_p$25 < _p$23) {
                      const _p$26 = _p$24[_p$25];
                      if (!(_p$26.table === k$2 && _M0MPC15array5Array8containsGsE(_p$26.columns, _col$2))) {
                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$22, _p$26);
                      }
                      _tmp$20 = _p$25 + 1 | 0;
                      continue;
                    } else {
                      _tmp$19 = _p$22;
                      break;
                    }
                  }
                  _tmp$18.indexes = _tmp$19;
                  const _tmp$21 = s.data;
                  const _p$25 = s.data.tables;
                  const _p$26 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$25.len);
                  const _p$27 = _p$25.len;
                  const _p$28 = _p$25.buf;
                  let _tmp$22 = 0;
                  while (true) {
                    const _p$29 = _tmp$22;
                    if (_p$29 < _p$27) {
                      const _p$30 = _p$28[_p$29];
                      let _p$31;
                      if (_p$30.key === k$2) {
                        const _tmp$23 = _p$30.key;
                        const _p$32 = _p$30.columns;
                        const _p$33 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src6parser6ColumnE([], 0);
                        const _p$34 = _p$32.len;
                        const _p$35 = _p$32.buf;
                        let _tmp$24;
                        let _tmp$25 = 0;
                        while (true) {
                          const _p$36 = _tmp$25;
                          if (_p$36 < _p$34) {
                            const _p$37 = _p$35[_p$36];
                            const _p$38 = _p$37.name;
                            if (!(_p$38 === _col$2)) {
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$33, _p$37);
                            }
                            _tmp$25 = _p$36 + 1 | 0;
                            continue;
                          } else {
                            _tmp$24 = _p$33;
                            break;
                          }
                        }
                        _p$31 = new _M0TP45local14pg_2dlockcheck3src7catalog5Table(_tmp$23, _tmp$24, _p$30.partitioned);
                      } else {
                        _p$31 = _p$30;
                      }
                      _p$26.buf[_p$29] = _p$31;
                      _tmp$22 = _p$29 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$21.tables = _p$26;
                  const _tmp$23 = s.data;
                  const _p$29 = s.data.checks;
                  const _p$30 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5CheckE([], 0);
                  const _p$31 = _p$29.len;
                  const _p$32 = _p$29.buf;
                  let _tmp$24;
                  let _tmp$25 = 0;
                  while (true) {
                    const _p$33 = _tmp$25;
                    if (_p$33 < _p$31) {
                      const _p$34 = _p$32[_p$33];
                      if (!(_p$34.table === k$2 && _M0IPC16option6OptionPB2Eq5equalGsE(_p$34.column, _col$2))) {
                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$30, _p$34);
                      }
                      _tmp$25 = _p$33 + 1 | 0;
                      continue;
                    } else {
                      _tmp$24 = _p$30;
                      break;
                    }
                  }
                  _tmp$23.checks = _tmp$24;
                  break;
                }
                case 2: {
                  const _SetType = _bind$10;
                  const _col$3 = _SetType._0;
                  const _typ = _SetType._1;
                  const _raw = _SetType._2;
                  const _tmp$26 = s.data;
                  const _p$33 = s.data.tables;
                  const _p$34 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$33.len);
                  const _p$35 = _p$33.len;
                  const _p$36 = _p$33.buf;
                  let _tmp$27 = 0;
                  while (true) {
                    const _p$37 = _tmp$27;
                    if (_p$37 < _p$35) {
                      const _p$38 = _p$36[_p$37];
                      let _p$39;
                      if (_p$38.key === k$2) {
                        const _tmp$28 = _p$38.key;
                        const _p$40 = _p$38.columns;
                        const _p$41 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$40.len);
                        const _p$42 = _p$40.len;
                        const _p$43 = _p$40.buf;
                        let _tmp$29 = 0;
                        while (true) {
                          const _p$44 = _tmp$29;
                          if (_p$44 < _p$42) {
                            const _p$45 = _p$43[_p$44];
                            const _p$46 = _p$45.name === _col$3 ? new _M0TP45local14pg_2dlockcheck3src6parser6Column(_p$45.name, _typ, _raw, _p$45.default_expr, _p$45.not_null, _p$45.generated, _p$45.serial, _p$45.constraints) : _p$45;
                            _p$41.buf[_p$44] = _p$46;
                            _tmp$29 = _p$44 + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _p$39 = new _M0TP45local14pg_2dlockcheck3src7catalog5Table(_tmp$28, _p$41, _p$38.partitioned);
                      } else {
                        _p$39 = _p$38;
                      }
                      _p$34.buf[_p$37] = _p$39;
                      _tmp$27 = _p$37 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$26.tables = _p$34;
                  break;
                }
                case 9: {
                  const _RenameTable = _bind$10;
                  const _to = _RenameTable._0;
                  const parts = _M0MPC15array5Array4copyGUssEE(_n$2.parts);
                  const _bind$15 = parts.len - 1 | 0;
                  if (_bind$15 < 0 || _bind$15 >= parts.len) {
                    $panic();
                  }
                  parts.buf[_bind$15] = _to;
                  const nk = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(s, new _M0TP45local14pg_2dlockcheck3src6parser4Name(parts));
                  const _tmp$28 = s.data;
                  const _p$37 = s.data.dropped_checks;
                  const _p$38 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$37.len);
                  const _p$39 = _p$37.len;
                  const _p$40 = _p$37.buf;
                  let _tmp$29 = 0;
                  while (true) {
                    const _p$41 = _tmp$29;
                    if (_p$41 < _p$39) {
                      const _p$42 = _p$40[_p$41];
                      const _p$43 = _p$42._0 === k$2 ? { _0: nk, _1: _p$42._1 } : _p$42;
                      _p$38.buf[_p$41] = _p$43;
                      _tmp$29 = _p$41 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$28.dropped_checks = _p$38;
                  const _tmp$30 = s.data;
                  const _p$41 = s.data.partitions;
                  const _p$42 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$41.len);
                  const _p$43 = _p$41.len;
                  const _p$44 = _p$41.buf;
                  let _tmp$31 = 0;
                  while (true) {
                    const _p$45 = _tmp$31;
                    if (_p$45 < _p$43) {
                      const _p$46 = _p$44[_p$45];
                      const _p$47 = new _M0TP45local14pg_2dlockcheck3src7catalog13PartitionLink(_p$46.parent === k$2 ? nk : _p$46.parent, _p$46.child === k$2 ? nk : _p$46.child, _p$46.is_default);
                      _p$42.buf[_p$45] = _p$47;
                      _tmp$31 = _p$45 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$30.partitions = _p$42;
                  const _tmp$32 = s.data;
                  const _p$45 = s.data.tables;
                  const _p$46 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$45.len);
                  const _p$47 = _p$45.len;
                  const _p$48 = _p$45.buf;
                  let _tmp$33 = 0;
                  while (true) {
                    const _p$49 = _tmp$33;
                    if (_p$49 < _p$47) {
                      const _p$50 = _p$48[_p$49];
                      const _p$51 = _p$50.key === k$2 ? new _M0TP45local14pg_2dlockcheck3src7catalog5Table(nk, _p$50.columns, _p$50.partitioned) : _p$50;
                      _p$46.buf[_p$49] = _p$51;
                      _tmp$33 = _p$49 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$32.tables = _p$46;
                  const _tmp$34 = s.data;
                  const _p$49 = s.data.indexes;
                  const _p$50 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$49.len);
                  const _p$51 = _p$49.len;
                  const _p$52 = _p$49.buf;
                  let _tmp$35 = 0;
                  while (true) {
                    const _p$53 = _tmp$35;
                    if (_p$53 < _p$51) {
                      const _p$54 = _p$52[_p$53];
                      const _p$55 = _p$54.table === k$2 ? new _M0TP45local14pg_2dlockcheck3src7catalog5Index(_p$54.key, nk, _p$54.columns, _p$54.usable, _p$54.owner) : _p$54;
                      _p$50.buf[_p$53] = _p$55;
                      _tmp$35 = _p$53 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$34.indexes = _p$50;
                  const _tmp$36 = s.data;
                  const _p$53 = s.data.checks;
                  const _p$54 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$53.len);
                  const _p$55 = _p$53.len;
                  const _p$56 = _p$53.buf;
                  let _tmp$37 = 0;
                  while (true) {
                    const _p$57 = _tmp$37;
                    if (_p$57 < _p$55) {
                      const _p$58 = _p$56[_p$57];
                      const _p$59 = _p$58.table === k$2 ? new _M0TP45local14pg_2dlockcheck3src7catalog5Check(nk, _p$58.name, _p$58.column, _p$58.validated, _p$58.enforced, _p$58.added_tx, _p$58.kind) : _p$58;
                      _p$54.buf[_p$57] = _p$59;
                      _tmp$37 = _p$57 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$36.checks = _p$54;
                  const _p$57 = s.created;
                  const _p$58 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$57.len);
                  const _p$59 = _p$57.len;
                  const _p$60 = _p$57.buf;
                  let _tmp$38 = 0;
                  while (true) {
                    const _p$61 = _tmp$38;
                    if (_p$61 < _p$59) {
                      const _p$62 = _p$60[_p$61];
                      const _p$63 = _p$62 === k$2 ? nk : _p$62;
                      _p$58.buf[_p$61] = _p$63;
                      _tmp$38 = _p$61 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  s.created = _p$58;
                  break;
                }
                case 10: {
                  const _RenameColumn = _bind$10;
                  const _from = _RenameColumn._0;
                  const _to$2 = _RenameColumn._1;
                  const _tmp$39 = s.data;
                  const _p$61 = s.data.tables;
                  const _p$62 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$61.len);
                  const _p$63 = _p$61.len;
                  const _p$64 = _p$61.buf;
                  let _tmp$40 = 0;
                  while (true) {
                    const _p$65 = _tmp$40;
                    if (_p$65 < _p$63) {
                      const _p$66 = _p$64[_p$65];
                      let _p$67;
                      if (_p$66.key === k$2) {
                        const _tmp$41 = _p$66.key;
                        const _p$68 = _p$66.columns;
                        const _p$69 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$68.len);
                        const _p$70 = _p$68.len;
                        const _p$71 = _p$68.buf;
                        let _tmp$42 = 0;
                        while (true) {
                          const _p$72 = _tmp$42;
                          if (_p$72 < _p$70) {
                            const _p$73 = _p$71[_p$72];
                            const _p$74 = _p$73.name === _from ? new _M0TP45local14pg_2dlockcheck3src6parser6Column(_to$2, _p$73.typ, _p$73.type_sql, _p$73.default_expr, _p$73.not_null, _p$73.generated, _p$73.serial, _p$73.constraints) : _p$73;
                            _p$69.buf[_p$72] = _p$74;
                            _tmp$42 = _p$72 + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _p$67 = new _M0TP45local14pg_2dlockcheck3src7catalog5Table(_tmp$41, _p$69, _p$66.partitioned);
                      } else {
                        _p$67 = _p$66;
                      }
                      _p$62.buf[_p$65] = _p$67;
                      _tmp$40 = _p$65 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$39.tables = _p$62;
                  const _tmp$41 = s.data;
                  const _p$65 = s.data.checks;
                  const _p$66 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$65.len);
                  const _p$67 = _p$65.len;
                  const _p$68 = _p$65.buf;
                  let _tmp$42 = 0;
                  while (true) {
                    const _p$69 = _tmp$42;
                    if (_p$69 < _p$67) {
                      const _p$70 = _p$68[_p$69];
                      const _p$71 = _p$70.table === k$2 && _M0IPC16option6OptionPB2Eq5equalGsE(_p$70.column, _from) ? new _M0TP45local14pg_2dlockcheck3src7catalog5Check(_p$70.table, _p$70.name, _to$2, _p$70.validated, _p$70.enforced, _p$70.added_tx, _p$70.kind) : _p$70;
                      _p$66.buf[_p$69] = _p$71;
                      _tmp$42 = _p$69 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$41.checks = _p$66;
                  const _tmp$43 = s.data;
                  const _p$69 = s.data.indexes;
                  const _p$70 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$69.len);
                  const _p$71 = _p$69.len;
                  const _p$72 = _p$69.buf;
                  let _tmp$44 = 0;
                  while (true) {
                    const _p$73 = _tmp$44;
                    if (_p$73 < _p$71) {
                      const _p$74 = _p$72[_p$73];
                      let _p$75;
                      if (_p$74.table === k$2) {
                        const _tmp$45 = _p$74.key;
                        const _tmp$46 = _p$74.table;
                        const _p$76 = _p$74.columns;
                        const _p$77 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$76.len);
                        const _p$78 = _p$76.len;
                        const _p$79 = _p$76.buf;
                        let _tmp$47 = 0;
                        while (true) {
                          const _p$80 = _tmp$47;
                          if (_p$80 < _p$78) {
                            const _p$81 = _p$79[_p$80];
                            const _p$82 = _p$81 === _from ? _to$2 : _p$81;
                            _p$77.buf[_p$80] = _p$82;
                            _tmp$47 = _p$80 + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _p$75 = new _M0TP45local14pg_2dlockcheck3src7catalog5Index(_tmp$45, _tmp$46, _p$77, _p$74.usable, _p$74.owner);
                      } else {
                        _p$75 = _p$74;
                      }
                      _p$70.buf[_p$73] = _p$75;
                      _tmp$44 = _p$73 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$43.indexes = _p$70;
                  break;
                }
              }
              _tmp$3 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case 13: {
          const _Dml = _bind;
          const _k = _Dml._0;
          if (s.in_tx && (_k === "update" || _k === "delete")) {
            s.dml = true;
          }
          break;
        }
      }
      break _L;
    }
    let found = -1;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < s.frames.len) {
        const _bind = s.frames;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        if (_bind.buf[i].name === name) {
          found = i;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (found < 0) {
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(notes, `Unknown SAVEPOINT: ${name}`);
    } else {
      const _bind = st.kind;
      if (_bind.$tag === 5) {
        const _bind$2 = s.frames;
        const _bind$3 = found;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        _M0MP45local14pg_2dlockcheck3src7catalog5State7restore(s, _bind$2.buf[_bind$3]);
        const _bind$4 = s.frames;
        const _bind$5 = found + 1 | 0;
        const _bind$6 = _bind$4.len;
        const _bind$7 = _bind$5 < 0 ? 0 : _bind$5 > _bind$6 ? _bind$6 : _bind$5;
        s.frames = _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src7catalog5FrameE(_bind$4.buf, 0, _bind$7));
      } else {
        const _bind$2 = s.frames;
        const _bind$3 = found;
        const _bind$4 = _bind$2.len;
        const _bind$5 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
        s.frames = _M0MPC15array9ArrayView9to__ownedGsE(new _M0TPB9ArrayViewGRP45local14pg_2dlockcheck3src7catalog5FrameE(_bind$2.buf, 0, _bind$5));
      }
    }
  }
  return notes;
}
function _M0MP45local14pg_2dlockcheck3src7catalog5State4json(s) {
  const _p = s.in_tx;
  const _tmp = { _0: "in_tx", _1: _p ? "true" : "false" };
  const _tmp$2 = { _0: "tx_index", _1: _M0FP45local14pg_2dlockcheck3src6common3num(s.tx_index) };
  const _p$2 = s.frames;
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp$3 = 0;
  while (true) {
    const _p$6 = _tmp$3;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = _p$7.name;
      _p$3.buf[_p$6] = _p$8;
      _tmp$3 = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$4 = { _0: "savepoints", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(_p$3) };
  const _tmp$5 = { _0: "session_lock_timeout_ms", _1: _M0FP45local14pg_2dlockcheck3src6common8optional(s.data.session_lock) };
  const _tmp$6 = { _0: "local_lock_timeout_ms", _1: _M0FP45local14pg_2dlockcheck3src6common8optional(s.data.local_lock) };
  const _tmp$7 = { _0: "lock_timeout_ms", _1: _M0FP45local14pg_2dlockcheck3src6common8optional(_M0MP45local14pg_2dlockcheck3src7catalog5State13lock__timeout(s)) };
  const _tmp$8 = { _0: "session_statement_timeout_ms", _1: _M0FP45local14pg_2dlockcheck3src6common8optional(s.data.session_statement) };
  const _tmp$9 = { _0: "local_statement_timeout_ms", _1: _M0FP45local14pg_2dlockcheck3src6common8optional(s.data.local_statement) };
  const _tmp$10 = { _0: "statement_timeout_ms", _1: _M0FP45local14pg_2dlockcheck3src6common8optional(_M0MP45local14pg_2dlockcheck3src7catalog5State18statement__timeout(s)) };
  const _tmp$11 = { _0: "search_path", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_M0MP45local14pg_2dlockcheck3src7catalog5State6schema(s)) };
  const _tmp$12 = { _0: "created_in_current_tx", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(s.created) };
  const _p$6 = s.held;
  const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$6.len);
  const _p$8 = _p$6.len;
  const _p$9 = _p$6.buf;
  let _tmp$13 = 0;
  while (true) {
    const _p$10 = _tmp$13;
    if (_p$10 < _p$8) {
      const _p$11 = _p$9[_p$10];
      const _tmp$14 = { _0: "table", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_p$11.table) };
      const _p$12 = _p$11.modes;
      const _p$13 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$12.len);
      const _p$14 = _p$12.len;
      const _p$15 = _p$12.buf;
      let _tmp$15 = 0;
      while (true) {
        const _p$16 = _tmp$15;
        if (_p$16 < _p$14) {
          const _p$17 = _p$15[_p$16];
          const _p$18 = _M0FP45local14pg_2dlockcheck3src5locks5names();
          if (_p$17 < 0 || _p$17 >= _p$18.len) {
            $panic();
          }
          const _p$19 = _p$18.buf[_p$17];
          _p$13.buf[_p$16] = _p$19;
          _tmp$15 = _p$16 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$16 = _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp$14, { _0: "modes", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(_p$13) }], 2));
      _p$7.buf[_p$10] = _p$16;
      _tmp$13 = _p$10 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$14 = { _0: "held_locks_in_tx", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(_p$7) };
  const _p$10 = s.data.tables;
  const _p$11 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$10.len);
  const _p$12 = _p$10.len;
  const _p$13 = _p$10.buf;
  let _tmp$15 = 0;
  while (true) {
    const _p$14 = _tmp$15;
    if (_p$14 < _p$12) {
      const _p$15 = _p$13[_p$14];
      const _p$16 = _p$15.key;
      _p$11.buf[_p$14] = _p$16;
      _tmp$15 = _p$14 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$16 = { _0: "tables", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(_p$11) };
  const _p$14 = s.data.indexes;
  const _p$15 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$14.len);
  const _p$16 = _p$14.len;
  const _p$17 = _p$14.buf;
  let _tmp$17 = 0;
  while (true) {
    const _p$18 = _tmp$17;
    if (_p$18 < _p$16) {
      const _p$19 = _p$17[_p$18];
      const _tmp$18 = { _0: "name", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_p$19.key) };
      const _tmp$19 = { _0: "table", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_p$19.table) };
      const _tmp$20 = { _0: "columns", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(_p$19.columns) };
      const _p$20 = _p$19.usable;
      const _p$21 = _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp$18, _tmp$19, _tmp$20, { _0: "usable", _1: _p$20 ? "true" : "false" }], 4));
      _p$15.buf[_p$18] = _p$21;
      _tmp$17 = _p$18 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$18 = { _0: "indexes", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(_p$15) };
  const _p$18 = s.data.checks;
  const _p$19 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5CheckE([], 0);
  const _p$20 = _p$18.len;
  const _p$21 = _p$18.buf;
  let _p$22;
  let _tmp$19 = 0;
  while (true) {
    const _p$23 = _tmp$19;
    if (_p$23 < _p$20) {
      const _p$24 = _p$21[_p$23];
      if (_p$24.validated && _M0IP016_24default__implPB2Eq10not__equalGOsE(_p$24.column, undefined)) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$19, _p$24);
      }
      _tmp$19 = _p$23 + 1 | 0;
      continue;
    } else {
      _p$22 = _p$19;
      break;
    }
  }
  const _p$23 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$22.len);
  const _p$24 = _p$22.len;
  const _p$25 = _p$22.buf;
  let _tmp$20 = 0;
  while (true) {
    const _p$26 = _tmp$20;
    if (_p$26 < _p$24) {
      const _p$27 = _p$25[_p$26];
      const _p$28 = `${_p$27.table}:${_p$27.name}`;
      _p$23.buf[_p$26] = _p$28;
      _tmp$20 = _p$26 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$21 = { _0: "validated_not_null_checks", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(_p$23) };
  const _p$26 = s.data.checks;
  const _p$27 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src7catalog5CheckE([], 0);
  const _p$28 = _p$26.len;
  const _p$29 = _p$26.buf;
  let _p$30;
  let _tmp$22 = 0;
  while (true) {
    const _p$31 = _tmp$22;
    if (_p$31 < _p$28) {
      const _p$32 = _p$29[_p$31];
      if (!_p$32.validated) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$27, _p$32);
      }
      _tmp$22 = _p$31 + 1 | 0;
      continue;
    } else {
      _p$30 = _p$27;
      break;
    }
  }
  const _p$31 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$30.len);
  const _p$32 = _p$30.len;
  const _p$33 = _p$30.buf;
  let _tmp$23 = 0;
  while (true) {
    const _p$34 = _tmp$23;
    if (_p$34 < _p$32) {
      const _p$35 = _p$33[_p$34];
      const _p$36 = `${_p$35.table}:${_p$35.name}`;
      _p$31.buf[_p$34] = _p$36;
      _tmp$23 = _p$34 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp, _tmp$2, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$14, _tmp$16, _tmp$18, _tmp$21, { _0: "unvalidated_constraints", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(_p$31) }], 16));
}
function _M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(_x_227, _x_228) {
  switch (_x_227) {
    case 0: {
      if (_x_228 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_228 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_228 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP45local14pg_2dlockcheck3src5rules8Severity4text(s) {
  switch (s) {
    case 0: {
      return "Critical";
    }
    case 1: {
      return "Warning";
    }
    default: {
      return "Info";
    }
  }
}
function _M0MP45local14pg_2dlockcheck3src5rules10Diagnostic4json(d) {
  const _tmp = { _0: "rule_id", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(d.rule_id) };
  const _tmp$2 = { _0: "slug", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(d.slug) };
  const _tmp$3 = { _0: "severity", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_M0MP45local14pg_2dlockcheck3src5rules8Severity4text(d.severity)) };
  const _bind = _M0FP45local14pg_2dlockcheck3src5locks5names();
  const _bind$2 = d.lock;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  const _tmp$4 = { _0: "lock_mode", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_bind.buf[_bind$2]) };
  const _p = _M0FP45local14pg_2dlockcheck3src5locks8conflict(d.lock, 0);
  const _tmp$5 = { _0: "blocks_reads", _1: _p ? "true" : "false" };
  const _p$2 = _M0FP45local14pg_2dlockcheck3src5locks8conflict(d.lock, 2);
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "blocks_writes", _1: _p$2 ? "true" : "false" }, { _0: "pg_version_note", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(d.pg_version_note) }, { _0: "span", _1: _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(d.span) }, { _0: "message_zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(d.message_zh) }, { _0: "message_en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(d.message_en) }, { _0: "fix_hint", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(d.fix_hint) }, { _0: "statement_index", _1: _M0FP45local14pg_2dlockcheck3src6common3num(d.statement_index) }], 12));
}
function _M0FP45local14pg_2dlockcheck3src5rules4rule(id) {
  switch (id) {
    case 1: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3217;
    }
    case 2: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3218;
    }
    case 3: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3219;
    }
    case 4: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3220;
    }
    case 5: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3221;
    }
    case 6: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3222;
    }
    case 7: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3223;
    }
    case 8: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3224;
    }
    case 9: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3225;
    }
    case 10: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3226;
    }
    case 11: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3227;
    }
    case 12: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3228;
    }
    case 13: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3229;
    }
    case 14: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3230;
    }
    case 15: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3231;
    }
    case 16: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3232;
    }
    case 17: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3233;
    }
    case 18: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3234;
    }
    case 19: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3235;
    }
    default: {
      return _M0FP45local14pg_2dlockcheck3src5rules4ruleN5tupleS3236;
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules4emit(out, id, sev, lock, span, index, pg, note) {
  const r = _M0FP45local14pg_2dlockcheck3src5rules4rule(id);
  const rule_id = `PG${_M0MPC16string6String10pad__start(_M0MPC13int3Int18to__string_2einner(id, 10), 3, 48)}`;
  let _tmp;
  let _p;
  _L: {
    _L$2: {
      const _p$2 = out.len;
      const _p$3 = out.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          if (_p$5.rule_id === rule_id && (_p$5.span.start_offset === span.start_offset && _p$5.statement_index === index)) {
            _p = true;
            break _L$2;
          }
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = false;
      break _L;
    }
    _tmp = _p;
  }
  if (!_tmp) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, new _M0TP45local14pg_2dlockcheck3src5rules10Diagnostic(rule_id, r._0, sev, lock, span, r._1, r._2, r._3, `PG ${_M0MPC13int3Int18to__string_2einner(pg, 10)}: ${note}`, index));
    return;
  } else {
    return;
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules13safe__default(e, pg) {
  if (e === undefined) {
    return false;
  } else {
    const _Some = e;
    const _v = _Some;
    return pg >= 11 && ((_M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(_v.kind, 0) || _M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(_v.kind, 1)) && _v.non_null);
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules13fast__default(e, pg) {
  if (e === undefined) {
    return true;
  } else {
    const _Some = e;
    const _v = _Some;
    return pg >= 11 && (_M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(_v.kind, 0) || _M0IP45local14pg_2dlockcheck3src6parser8ExprKindPB2Eq5equal(_v.kind, 1));
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules10safe__type(old, new$$, using_expr) {
  if (using_expr) {
    return false;
  }
  let a;
  let b;
  _L: {
    if (old === undefined) {
      return false;
    } else {
      const _Some = old;
      const _x = _Some;
      switch (_x.$tag) {
        case 0: {
          const _Varchar = _x;
          const _x$2 = _Varchar._0;
          if (_x$2 === undefined) {
            switch (new$$.$tag) {
              case 0: {
                const _Varchar$2 = new$$;
                const _x$3 = _Varchar$2._0;
                if (_x$3 === undefined) {
                  return true;
                } else {
                  a = _x;
                  b = new$$;
                  break _L;
                }
              }
              case 1: {
                return true;
              }
              default: {
                a = _x;
                b = new$$;
                break _L;
              }
            }
          } else {
            const _Some$2 = _x$2;
            const _a = _Some$2;
            switch (new$$.$tag) {
              case 0: {
                const _Varchar$2 = new$$;
                const _x$3 = _Varchar$2._0;
                if (_x$3 === undefined) {
                  return true;
                } else {
                  const _Some$3 = _x$3;
                  const _b = _Some$3;
                  return _b >= _a;
                }
              }
              case 1: {
                return true;
              }
              default: {
                a = _x;
                b = new$$;
                break _L;
              }
            }
          }
        }
        case 1: {
          if (new$$.$tag === 0) {
            const _Varchar$2 = new$$;
            const _x$3 = _Varchar$2._0;
            if (_x$3 === undefined) {
              return true;
            } else {
              a = _x;
              b = new$$;
              break _L;
            }
          } else {
            a = _x;
            b = new$$;
            break _L;
          }
        }
        case 2: {
          if (new$$.$tag === 3) {
            return true;
          } else {
            a = _x;
            b = new$$;
            break _L;
          }
        }
        default: {
          a = _x;
          b = new$$;
          break _L;
        }
      }
    }
  }
  return _M0IP45local14pg_2dlockcheck3src6parser10ColumnTypePB2Eq5equal(a, b);
}
function _M0FP45local14pg_2dlockcheck3src5rules11constraints(out, c, n, state, loc, idx, pg) {
  const lock = _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 2) ? 5 : 7;
  if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 2)) {
    if (!c.not_valid) {
      _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 10, 0, lock, loc, idx, pg, "Immediate validation; parent and child locks");
    }
    if (!_M0MP45local14pg_2dlockcheck3src7catalog5State13index__covers(state, n, c.columns)) {
      _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 13, 1, lock, loc, idx, pg, "Unknown pre-existing indexes are not assumed absent");
      return;
    } else {
      return;
    }
  } else {
    if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 3) && (!c.not_valid && c.enforced)) {
      _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 11, 0, lock, loc, idx, pg, "Use separate transactions to reduce lock lifetime");
      return;
    } else {
      if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 4)) {
        if (pg < 18 || !c.not_valid) {
          _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 8, 0, lock, loc, idx, pg, "Native NOT NULL NOT VALID requires PG18");
          return;
        } else {
          return;
        }
      } else {
        if ((_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 1) || _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(c.kind, 0)) && _M0IPC16option6OptionPB2Eq5equalGRP45local14pg_2dlockcheck3src6parser4NameE(c.using_index, undefined)) {
          _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 14, 0, lock, loc, idx, pg, "Attach a prebuilt unique index");
          return;
        } else {
          return;
        }
      }
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules20partitioned__reindex(st, state) {
  const _bind = st.kind;
  if (_bind.$tag === 12) {
    const _Maintenance = _bind;
    const _x = _Maintenance._0;
    if (_x === "reindex") {
      const _x$2 = _Maintenance._1;
      if (_x$2.len === 1) {
        const _target = _x$2.buf[0];
        const _bind$2 = _M0FP45local14pg_2dlockcheck3src6parser14reindex__scope(st.raw);
        switch (_bind$2) {
          case "table": {
            return _M0MP45local14pg_2dlockcheck3src7catalog5State11partitioned(state, _target);
          }
          case "index": {
            return _M0MP45local14pg_2dlockcheck3src7catalog5State18partitioned__index(state, _target);
          }
          default: {
            return false;
          }
        }
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules10standalone(st, state) {
  const _bind = st.kind;
  switch (_bind.$tag) {
    case 9: {
      const _CreateIndex = _bind;
      const _i = _CreateIndex._0;
      return _i.concurrent;
    }
    case 10: {
      const _DropIndex = _bind;
      return _DropIndex._1;
    }
    case 12: {
      const _Maintenance = _bind;
      const _k = _Maintenance._0;
      const _ns = _Maintenance._1;
      const _cc = _Maintenance._2;
      return _k === "vacuum" || (_k === "cluster" && _ns.len === 0 || _k === "reindex" && (_cc || (_M0FP45local14pg_2dlockcheck3src5rules20partitioned__reindex(st, state) || _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["schema", "system", "database"], 3), _M0FP45local14pg_2dlockcheck3src6parser14reindex__scope(st.raw)))));
    }
    case 8: {
      const _AlterTable = _bind;
      const _actions = _AlterTable._1;
      const _p = _actions.len;
      const _p$2 = _actions.buf;
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          const _p$4 = _p$2[_p$3];
          const _p$5 = _p$4.kind;
          let _tmp$2;
          if (_p$5.$tag === 11) {
            const _p$6 = _p$5;
            const _p$7 = _p$6._0;
            if (_p$7.$tag === 2) {
              _tmp$2 = true;
            } else {
              _tmp$2 = false;
            }
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            return true;
          }
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    }
    default: {
      return false;
    }
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules7command(st, state) {
  const _bind = st.kind;
  if (_bind.$tag === 8) {
    const _AlterTable = _bind;
    const _x = _AlterTable._1;
    if (_x.len === 1) {
      const _x$2 = _x.buf[0];
      const _x$3 = _x$2.kind;
      if (_x$3.$tag === 11) {
        const _Partition = _x$3;
        const _op = _Partition._0;
        let _tmp;
        switch (_op.$tag) {
          case 2: {
            _tmp = "DETACH PARTITION CONCURRENTLY";
            break;
          }
          case 1: {
            _tmp = "DETACH PARTITION";
            break;
          }
          case 3: {
            _tmp = "DETACH PARTITION FINALIZE";
            break;
          }
          default: {
            const _Attach = _op;
            const _x$4 = _Attach._0;
            if (_x$4 === true) {
              _tmp = "ATTACH PARTITION DEFAULT";
            } else {
              _tmp = "ATTACH PARTITION";
            }
          }
        }
        return _tmp;
      }
    }
  }
  if (_M0FP45local14pg_2dlockcheck3src5rules10standalone(st, state)) {
    _L: {
      _L$2: {
        const _bind$2 = st.kind;
        switch (_bind$2.$tag) {
          case 9: {
            break _L$2;
          }
          case 10: {
            break _L$2;
          }
          case 12: {
            const _Maintenance = _bind$2;
            const _x = _Maintenance._0;
            if (_x === "reindex") {
              const _x$2 = _Maintenance._2;
              if (_x$2 === true) {
                break _L$2;
              } else {
                return `REINDEX ${_M0MPC16string6String9to__upper(_M0FP45local14pg_2dlockcheck3src6parser14reindex__scope(st.raw))}`;
              }
            } else {
              break _L;
            }
          }
          default: {
            break _L;
          }
        }
      }
      return `${_M0MP45local14pg_2dlockcheck3src6parser9Statement3tag(st)} CONCURRENTLY`;
    }
    return _M0MP45local14pg_2dlockcheck3src6parser9Statement3tag(st);
  } else {
    _L: {
      const _bind$2 = st.kind;
      if (_bind$2.$tag === 6) {
        const _Setting = _bind$2;
        const _x = _Setting._2;
        if (_x === true) {
          return "SET LOCAL";
        } else {
          break _L;
        }
      } else {
        break _L;
      }
    }
    return _M0MP45local14pg_2dlockcheck3src6parser9Statement3tag(st);
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules8pinpoint(st) {
  const tokens = _M0FP45local14pg_2dlockcheck3src5lexer3lex(st.raw).tokens;
  let t;
  _L: {
    _L$2: {
      const _bind = st.kind;
      if (_bind.$tag === 8) {
        const _AlterTable = _bind;
        const _x = _AlterTable._1;
        if (_x.len === 1) {
          const _x$2 = _x.buf[0];
          const _x$3 = _x$2.kind;
          if (_x$3.$tag === 11) {
            const _Partition = _x$3;
            const _x$4 = _Partition._0;
            if (_x$4.$tag === 3) {
              t = _M0MPC15array5Array4lastGRP45local14pg_2dlockcheck3src5lexer5TokenE(tokens);
            } else {
              break _L$2;
            }
          } else {
            break _L$2;
          }
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    t = _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5lexer5TokenE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(tokens), (t$2) => _M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(t$2.kind, 0) && t$2.norm === "concurrently");
  }
  if (t === undefined) {
    return st.span;
  } else {
    const _Some = t;
    const _tok = _Some;
    const s = _tok.span;
    const offset = st.span.start_offset;
    const line = st.span.start_line - 1 | 0;
    const col = s.start_line === 1 ? st.span.start_col - 1 | 0 : 0;
    const _bind = offset + s.start_offset | 0;
    const _bind$2 = offset + s.end_offset | 0;
    const _bind$3 = line + s.start_line | 0;
    const _bind$4 = line + s.end_line | 0;
    const _bind$5 = col + s.start_col | 0;
    const _bind$6 = col + s.end_col | 0;
    return new _M0TP45local14pg_2dlockcheck3src5lexer4Span(_bind, _bind$2, _bind$3, _bind$5, _bind$4, _bind$6);
  }
}
function _M0FP45local14pg_2dlockcheck3src5rules17assess__statement(issues, r, st, tx, count, state) {
  const span = st.span;
  const _bind = st.kind;
  switch (_bind.$tag) {
    case 12: {
      const _Maintenance = _bind;
      const _x = _Maintenance._0;
      if (_x === "reindex") {
        const _cc = _Maintenance._2;
        if (_M0FP45local14pg_2dlockcheck3src6parser14reindex__scope(st.raw) === "system") {
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX009", _cc ? "conflict" : "lock", _cc ? _M0FP45local14pg_2dlockcheck3src5rules8pinpoint(st) : span, "PostgreSQL 不支持并发重建系统目录索引。逐句发送也无法解除此限制。", "PostgreSQL cannot reindex system catalogs concurrently, even in a separate send.", "确认维护窗口和数据库范围。在事务外单独执行普通 REINDEX SYSTEM，先评估阻塞影响。", "Review blocking and the database scope. Schedule plain REINDEX SYSTEM alone outside a transaction."));
        }
      }
      break;
    }
    case 9: {
      const _CreateIndex = _bind;
      const _i = _CreateIndex._0;
      if ((_i.concurrent || !_M0MP45local14pg_2dlockcheck3src7catalog5State7is__new(state, _i.table)) && _M0MP45local14pg_2dlockcheck3src7catalog5State11partitioned(state, _i.table)) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX010", _i.concurrent ? "conflict" : "lock", _i.concurrent ? _M0FP45local14pg_2dlockcheck3src5rules8pinpoint(st) : span, "脚本声明了分区父表。PostgreSQL 不允许在父表上直接并发建索引。", "The script declares a partitioned parent. PostgreSQL cannot build an index on that parent concurrently.", "核对所有分区及索引定义。分别并发创建子索引，再规划父索引与挂接步骤，或为普通索引安排维护窗口。", "Check each partition and index definition. Plan concurrent child builds and attachment to the parent, or schedule a regular build."));
      }
      break;
    }
    case 8: {
      const _AlterTable = _bind;
      const _parent = _AlterTable._0;
      const _actions = _AlterTable._1;
      const _bind$2 = _actions.len;
      const _bind$3 = _actions.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const a = _bind$3[_];
          const _bind$4 = a.kind;
          if (_bind$4.$tag === 7) {
            const _ValidateConstraint = _bind$4;
            const _name = _ValidateConstraint._0;
            if (_M0MPC15array5Array8containsGUssEE(state.data.dropped_checks, { _0: _M0MP45local14pg_2dlockcheck3src7catalog5State3key(state, _parent), _1: _name })) {
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX015", "review", a.span, "脚本已删除这个约束，后续没有看到同名约束的重建。继续校验可能报错，跳过校验又会掩盖失败。", "The script dropped this constraint without a known replacement. Validation may fail. Omitting it would hide the failure.", "保留校验。确认目标表、约束定义和重建顺序，再执行后续语句。", "Keep the validation. Verify the table, definition and recreation order before continuing."));
            }
          }
          const _bind$5 = a.kind;
          if (_bind$5.$tag === 11) {
            const _Partition = _bind$5;
            const _op = _Partition._0;
            const known_default = _M0MP45local14pg_2dlockcheck3src7catalog5State23has__default__partition(state, _parent);
            _L: {
              _L$2: {
                switch (_op.$tag) {
                  case 3: {
                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX011", "review", _M0FP45local14pg_2dlockcheck3src5rules8pinpoint(st), "FINALIZE 只完成已经中断的分离。改成 CONCURRENTLY 会发起新的分离，改变父表能查询到的数据。", "FINALIZE finishes an interrupted detach. CONCURRENTLY starts a new one and can change the rows visible through the parent.", "保留原句。核对该父表与子分区在 pg_inherits 中的 inhdetachpending，确认确有待完成的分离。", "Keep FINALIZE. Check pg_inherits.inhdetachpending for this parent and child before finishing the detach."));
                    break;
                  }
                  case 1: {
                    break _L$2;
                  }
                  case 2: {
                    break _L$2;
                  }
                }
                break _L;
              }
              const cc = _M0IP45local14pg_2dlockcheck3src6parser11PartitionOpPB2Eq5equal(_op, _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp18DetachConcurrently__);
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue(known_default ? "EX012" : "EX013", cc && known_default ? "conflict" : cc ? "review" : "lock", a.span, known_default && !cc ? "普通分离会在父表持有重锁。脚本已挂载 DEFAULT 分区，改成并发分离会失败，之前的挂载可能已经提交。" : known_default ? "脚本已为该父表挂载 DEFAULT 分区，不能并发分离。若分步执行，前面的挂载可能已经提交。" : "普通分离会持有重锁。并发分离需要两个事务，且父表不能有 DEFAULT 分区。离线分析无法确认现有分区状态。", known_default && !cc ? "Regular detach locks the parent. The DEFAULT partition prevents a concurrent detach, and its attachment may already have committed." : known_default ? "This script attaches a DEFAULT partition to the same parent. Concurrent detach is forbidden. Earlier sends may already have committed." : "Regular detach takes a heavy lock. Concurrent detach uses two transactions and requires a parent without a DEFAULT partition. Verify existing partitions.", "保留原文，核对分区归属、默认分区及待完成状态。普通分离请安排锁等待和回滚窗口。", "Preserve the input. Check partition membership, defaults and pending detaches. Plan lock time and recovery for a regular detach."));
            }
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      break;
    }
    case 10: {
      const _DropIndex = _bind;
      const _names = _DropIndex._0;
      const _cc = _DropIndex._1;
      let _tmp$2;
      let _p;
      _L: {
        _L$2: {
          const _p$2 = _names.len;
          const _p$3 = _names.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$4 = _tmp$3;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              if (_M0MP45local14pg_2dlockcheck3src7catalog5State18partitioned__index(state, _p$5)) {
                _p = true;
                break _L$2;
              }
              _tmp$3 = _p$4 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = false;
          break _L;
        }
        _tmp$2 = _p;
      }
      if (_tmp$2) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX014", _cc ? "conflict" : "lock", span, "脚本中的目标是分区索引。PostgreSQL 不支持并发删除这种索引。", "This script identifies a partitioned index. PostgreSQL cannot drop it concurrently.", "核对父索引和子索引的依赖，安排普通删除的锁等待窗口。", "Check dependencies on parent and child indexes and schedule a regular drop."));
      }
      break;
    }
  }
  if (_M0FP45local14pg_2dlockcheck3src5rules10standalone(st, state)) {
    const name = _M0FP45local14pg_2dlockcheck3src5rules7command(st, state);
    const partitioned = _M0FP45local14pg_2dlockcheck3src5rules20partitioned__reindex(st, state);
    const _p$2 = "autocommit";
    if (!(tx === _p$2)) {
      let reason;
      switch (tx) {
        case "outer": {
          reason = _M0FP45local14pg_2dlockcheck3src5rules17assess__statementN5tupleS3354;
          break;
        }
        case "implicit": {
          reason = _M0FP45local14pg_2dlockcheck3src5rules17assess__statementN5tupleS3355;
          break;
        }
        default: {
          reason = _M0FP45local14pg_2dlockcheck3src5rules17assess__statementN5tupleS3356;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("PG005", "conflict", _M0FP45local14pg_2dlockcheck3src5rules8pinpoint(st), `${reason._0}${partitioned ? "脚本中的目标是分区对象。" : ""}${name} 不能在事务块内执行。`, `${reason._1}${partitioned ? "The target is partitioned. " : ""}${name} cannot run in a transaction block.`, "先确认允许分步提交。使用同一连接设置超时，在事务外单独发送该命令，完成后恢复设置。", "Send this command alone with autocommit and no wrapper. Confirm partial commits are acceptable and set timeouts on the same connection."));
    } else {
      if (r.mode === "unknown") {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX001", "conditional", _M0FP45local14pg_2dlockcheck3src5rules8pinpoint(st), `${name} 必须单独发送。外层事务${count > 1 ? "和整批发送" : ""}会导致冲突。`, `${name} needs its own send. An outer transaction${count > 1 ? " or a multi-command batch" : ""} will fail.`, "确认使用自动提交且没有外层事务，再选择实际的发送方式。", "Confirm autocommit without an outer transaction and select the actual runner."));
      }
    }
  }
  _L$2: {
    _L$3: {
      const _bind$4 = st.kind;
      switch (_bind$4.$tag) {
        case 0: {
          break _L$3;
        }
        case 1: {
          break _L$3;
        }
        case 2: {
          break _L$3;
        }
        case 6: {
          const _Setting = _bind$4;
          const _x$2 = _Setting._2;
          if (_x$2 === true) {
            if (tx === "autocommit") {
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX004", r.mode === "unknown" ? "conditional" : "review", span, "逐句自动提交时，SET LOCAL 对下一条语句无效。它只在同一事务或同一多语句批次中有效。", "SET LOCAL expires before the next autocommit send. It applies within a transaction or a multi-command batch.", "确认目标命令允许进入事务。若必须单独执行，请在同一连接设置会话超时并在完成后恢复。", "Check whether the command allows a transaction. For standalone work, set and restore session timeouts on one connection."));
              return;
            } else {
              return;
            }
          } else {
            return;
          }
        }
        case 10: {
          const _DropIndex$2 = _bind$4;
          const _ns = _DropIndex$2._0;
          const _x$3 = _DropIndex$2._1;
          if (_x$3 === true) {
            if (_ns.len !== 1 || _M0FP45local14pg_2dlockcheck3src6parser12has__keyword(st.raw, "cascade")) {
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX005", "conflict", span, "并发删索引只允许一个目标，且不支持 CASCADE。", "Concurrent index drops require one target and cannot cascade.", "逐个检查索引依赖，再分别安排删除。", "Review dependencies and schedule each drop separately."));
              return;
            } else {
              return;
            }
          } else {
            return;
          }
        }
        case 14: {
          if (tx === "autocommit") {
            break _L$2;
          } else {
            if (tx === "implicit") {
              const _bind$5 = st.kind;
              if (_bind$5.$tag === 3) {
                break _L$2;
              } else {
                return;
              }
            } else {
              return;
            }
          }
        }
        case 3: {
          if (tx === "autocommit") {
            break _L$2;
          } else {
            if (tx === "implicit") {
              const _bind$5 = st.kind;
              if (_bind$5.$tag === 3) {
                break _L$2;
              } else {
                return;
              }
            } else {
              return;
            }
          }
        }
        default: {
          return;
        }
      }
    }
    if (r.outer || r.mode === "unknown") {
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX002", r.outer ? "review" : "conditional", span, "SQL 包含事务控制，外层事务与脚本可能争用提交边界。", "SQL transaction control can interfere with a runner-owned transaction.", "确认由脚本或运行器中的一方负责提交，核对回滚范围。", "Choose one owner for transaction control and verify the rollback boundary."));
    }
    if (_M0FP45local14pg_2dlockcheck3src6parser12has__keyword(st.raw, "chain") || _M0FP45local14pg_2dlockcheck3src6parser12has__keyword(st.raw, "prepared")) {
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX003", "review", span, "无法可靠推演链式或两阶段事务。", "Chained or prepared transactions are outside this model.", "请按真实的事务边界逐步核查。", "Review the actual transaction boundaries."));
      return;
    } else {
      return;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX006", r.mode === "unknown" ? "conditional" : "conflict", span, "此命令需要显式事务块。", "This command requires an explicit transaction block.", "确认事务起止位置及锁的释放时间。", "Verify explicit transaction boundaries and lock lifetime."));
}
function _M0FP45local14pg_2dlockcheck3src5rules10unit__json(start, end, commands) {
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "start_offset", _1: _M0FP45local14pg_2dlockcheck3src6common3num(start) }, { _0: "end_offset", _1: _M0FP45local14pg_2dlockcheck3src6common3num(end) }, { _0: "commands", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(commands) }], 3));
}
function _M0FP45local14pg_2dlockcheck3src5rules11send__units(sql, r, stmts, commands, broken) {
  if (r.mode === "unknown" || stmts.len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  if (r.send === "file") {
    return new _M0TPB5ArrayGsE([_M0FP45local14pg_2dlockcheck3src5rules10unit__json(0, sql.length, commands)], 1);
  }
  const units = new _M0TPB5ArrayGsE([], 0);
  if (r.send === "fragment") {
    let start = 0;
    let idx = 0;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i <= sql.length) {
        if (i === sql.length || _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i) === 59) {
          const _p = i + 1 | 0;
          const _p$2 = sql.length;
          const end = _p < _p$2 ? _p : _p$2;
          let _tmp$2;
          if (start < end) {
            let _tmp$3;
            if (i < sql.length) {
              _tmp$3 = true;
            } else {
              const _bind = _M0MPC16string6String4trim(_M0FP45local14pg_2dlockcheck3src6common5slice(sql, start, end), undefined);
              _tmp$3 = (_bind.end - _bind.start | 0) > 0;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const group = new _M0TPB5ArrayGsE([], 0);
            let _tmp$3;
            if (!broken) {
              let _tmp$4;
              if (idx < stmts.len) {
                const _bind = idx;
                if (_bind < 0 || _bind >= stmts.len) {
                  $panic();
                }
                _tmp$4 = stmts.buf[_bind].span.start_offset < end;
              } else {
                _tmp$4 = false;
              }
              _tmp$3 = _tmp$4;
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              const _bind = idx;
              if (_bind < 0 || _bind >= commands.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(group, commands.buf[_bind]);
              idx = idx + 1 | 0;
            }
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(units, _M0FP45local14pg_2dlockcheck3src5rules10unit__json(start, end, group));
          }
          start = end;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const _bind = stmts.len;
    const _bind$2 = stmts.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const st = _bind$2[i];
        const _tmp$2 = st.span.start_offset;
        const _tmp$3 = st.span.end_offset;
        if (i < 0 || i >= commands.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(units, _M0FP45local14pg_2dlockcheck3src5rules10unit__json(_tmp$2, _tmp$3, new _M0TPB5ArrayGsE([commands.buf[i]], 1)));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return units;
}
function _M0FP45local14pg_2dlockcheck3src5rules17unsafe__delimiter(sql) {
  const _p = _M0FP45local14pg_2dlockcheck3src5lexer3lex(sql).tokens;
  const _p$2 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenE([], 0);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let ends;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(_p$6.kind, 4) && _p$6.text === ";") {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$2, _p$6);
      }
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      ends = _p$2;
      break;
    }
  }
  let line = 1;
  let col = 1;
  let j = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < sql.length) {
      const c = _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i);
      if (c === 59) {
        let _tmp$3;
        if (j >= ends.len) {
          _tmp$3 = true;
        } else {
          const _bind = j;
          if (_bind < 0 || _bind >= ends.len) {
            $panic();
          }
          _tmp$3 = ends.buf[_bind].span.start_offset !== i;
        }
        if (_tmp$3) {
          const _bind = i + 1 | 0;
          const _bind$2 = line;
          const _bind$3 = line;
          const _bind$4 = col;
          const _bind$5 = col + 1 | 0;
          return new _M0TP45local14pg_2dlockcheck3src5lexer4Span(i, _bind, _bind$2, _bind$4, _bind$3, _bind$5);
        }
        j = j + 1 | 0;
      }
      if (c === 10 || c === 13 && _M0FP45local14pg_2dlockcheck3src6common4unit(sql, i + 1 | 0) !== 10) {
        line = line + 1 | 0;
        col = 1;
      } else {
        col = col + 1 | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP45local14pg_2dlockcheck3src5rules9execution(sql, parsed, r, commands, issues, diagnostics, errors, covered) {
  const stmts = parsed.statements;
  let broken = false;
  if (r.mode === "migrate-multi" || r.mode === "unknown") {
    const _bind = _M0FP45local14pg_2dlockcheck3src5rules17unsafe__delimiter(sql);
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _span = _Some;
      broken = true;
      _M0MPC15array5Array6insertGsE(issues, 0, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX007", r.mode === "unknown" ? "conditional" : "review", _span, "这里的分号在注释或引号内。golang-migrate 的多语句模式仍会切开它，执行内容可能改变。", "A semicolon in a comment or quoted token still splits the file in golang-migrate multi-statement mode.", "保留原文。改用能识别 SQL 的逐句发送，或确认整批发送兼容后再执行。", "Keep the input intact. Use a SQL-aware splitter or verify compatibility with a single batch."));
    }
  }
  if (!covered) {
    let span;
    if (errors.len > 0) {
      if (0 >= errors.len) {
        $panic();
      }
      span = errors.buf[0].span;
    } else {
      span = _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser9StatementRP45local14pg_2dlockcheck3src5lexer4SpanE(_M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src6parser9StatementE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(stmts), (s) => {
        const _bind = s.kind;
        if (_bind.$tag === 15) {
          return true;
        } else {
          return false;
        }
      }), (s) => s.span), _M0FP45local14pg_2dlockcheck3src5rules9executionN6recordS3442);
    }
    let _tmp;
    let _tmp$2;
    let _p;
    _L: {
      _L$2: {
        const _p$2 = issues.len;
        const _p$3 = issues.buf;
        let _tmp$3 = 0;
        while (true) {
          const _p$4 = _tmp$3;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            if (_p$5.code === "EX004") {
              _p = true;
              break _L$2;
            }
            _tmp$3 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = false;
        break _L;
      }
      _tmp$2 = _p;
    }
    if (!_tmp$2) {
      _tmp = true;
    } else {
      let _tmp$3;
      if (errors.len > 1) {
        _tmp$3 = true;
      } else {
        let _tmp$4;
        let _p$2;
        _L$2: {
          _L$3: {
            const _p$3 = stmts.len;
            const _p$4 = stmts.buf;
            let _tmp$5 = 0;
            while (true) {
              const _p$5 = _tmp$5;
              if (_p$5 < _p$3) {
                const _p$6 = _p$4[_p$5];
                const _p$7 = _p$6.kind;
                let _tmp$6;
                if (_p$7.$tag === 15) {
                  _tmp$6 = true;
                } else {
                  _tmp$6 = false;
                }
                if (_tmp$6) {
                  _p$2 = true;
                  break _L$3;
                }
                _tmp$5 = _p$5 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$4 = false;
            break _L$2;
          }
          _tmp$4 = _p$2;
        }
        _tmp$3 = _tmp$4;
      }
      _tmp = _tmp$3;
    }
    if (_tmp) {
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("COVERAGE", "review", span, "解析、版本或事务状态超出支持范围。", "Parse, version or transaction coverage is incomplete.", "查看结构诊断，修正 SQL 或逐句核对未覆盖的部分。", "Inspect the findings and verify unsupported commands separately."));
    }
  }
  const _bind = diagnostics.len;
  const _bind$2 = diagnostics.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.rule_id === "PG012") {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("PG012", "lock", d.span, "添加约束与验证在同一事务内。验证可以成功，但添加时的重锁要等到提交才释放。", "Validation may succeed, but the heavy lock taken by ADD remains until commit.", "先提交 ADD … NOT VALID，再用独立事务 VALIDATE。核对已有数据和分步提交的影响。", "Commit ADD … NOT VALID before validating separately. Check existing data and partial commits."));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (r.mode === "unknown" && (stmts.len > 1 && issues.len === 0)) {
    if (0 >= stmts.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(issues, new _M0TP45local14pg_2dlockcheck3src5rules5Issue("EX008", "conditional", stmts.buf[0].span, "逐句提交可提前释放锁，整批或外层事务会延长持锁。跨连接时 SET 不能保护后续命令。", "Per-statement commits release locks earlier. A batch or wrapper retains them. SET cannot protect another connection.", "确认连接是否复用、何时提交，以及运行器如何切分文件。", "Confirm connection reuse, commit boundaries and file splitting."));
  }
  let compatibility;
  let _tmp$2;
  let _p;
  _L: {
    _L$2: {
      const _p$2 = issues.len;
      const _p$3 = issues.buf;
      let _tmp$3 = 0;
      while (true) {
        const _p$4 = _tmp$3;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          if (_p$5.kind === "conflict") {
            _p = true;
            break _L$2;
          }
          _tmp$3 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = false;
      break _L;
    }
    _tmp$2 = _p;
  }
  if (_tmp$2) {
    compatibility = "conflict";
  } else {
    let _tmp$3;
    let _p$2;
    _L$2: {
      _L$3: {
        const _p$3 = issues.len;
        const _p$4 = issues.buf;
        let _tmp$4 = 0;
        while (true) {
          const _p$5 = _tmp$4;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            if (_p$6.kind === "review") {
              _p$2 = true;
              break _L$3;
            }
            _tmp$4 = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = false;
        break _L$2;
      }
      _tmp$3 = _p$2;
    }
    if (_tmp$3) {
      compatibility = "review";
    } else {
      let _tmp$4;
      let _p$3;
      _L$3: {
        _L$4: {
          const _p$4 = issues.len;
          const _p$5 = issues.buf;
          let _tmp$5 = 0;
          while (true) {
            const _p$6 = _tmp$5;
            if (_p$6 < _p$4) {
              const _p$7 = _p$5[_p$6];
              if (_p$7.kind === "conditional") {
                _p$3 = true;
                break _L$4;
              }
              _tmp$5 = _p$6 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$4 = false;
          break _L$3;
        }
        _tmp$4 = _p$3;
      }
      if (_tmp$4) {
        compatibility = "conditional";
      } else {
        compatibility = "compatible";
      }
    }
  }
  const _bind$3 = !(issues.len === 0) || !covered;
  const _bind$4 = _M0FP45local14pg_2dlockcheck3src5rules11send__units(sql, r, stmts, commands, broken);
  return new _M0TP45local14pg_2dlockcheck3src5rules9Execution(r, issues, _bind$4, compatibility, _bind$3);
}
function _M0FP45local14pg_2dlockcheck3src5rules7profile(mode) {
  _L: {
    _L$2: {
      switch (mode) {
        case "statement": {
          break _L$2;
        }
        case "transaction": {
          break _L$2;
        }
        case "batch": {
          break _L;
        }
        case "migrate": {
          break _L;
        }
        case "migrate-multi": {
          return new _M0TP45local14pg_2dlockcheck3src5rules7Profile(mode, "semicolon", "fragment", false);
        }
        default: {
          return _M0FP45local14pg_2dlockcheck3src5rules7profileN6recordS3474;
        }
      }
    }
    return new _M0TP45local14pg_2dlockcheck3src5rules7Profile(mode, "postgres", "statement", mode === "transaction");
  }
  return new _M0TP45local14pg_2dlockcheck3src5rules7Profile(mode, "none", "file", false);
}
function _M0FP45local14pg_2dlockcheck3src5rules11analyze__in(sql, pg, long_sec, mode) {
  const parsed = _M0FP45local14pg_2dlockcheck3src6parser5parse(sql);
  const runner = _M0FP45local14pg_2dlockcheck3src5rules7profile(mode);
  const batch = runner.send === "file" && parsed.statements.len > 1;
  const issues = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules5IssueE([], 0);
  const commands = new _M0TPB5ArrayGsE([], 0);
  let explicit = false;
  const state = _M0FP45local14pg_2dlockcheck3src7catalog7initial();
  const out = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules10DiagnosticE([], 0);
  const snapshots = new _M0TPB5ArrayGsE([], 0);
  const errors = _M0MPC15array5Array4copyGUssEE(parsed.diagnostics);
  let unknown = 0;
  let queue_lock = 0;
  let queue_timeout = undefined;
  let queue_wait = -1;
  const _bind = parsed.statements;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind$2) {
      const st = _bind$3[idx];
      const _bind$4 = st.kind;
      let opening;
      if (_bind$4.$tag === 0) {
        opening = true;
      } else {
        opening = false;
      }
      const promote = opening && (state.in_tx && (!explicit && batch));
      if (!state.in_tx && (runner.outer || batch && !opening)) {
        _M0MP45local14pg_2dlockcheck3src7catalog5State9start__tx(state);
      }
      const tx = explicit || opening ? "sql" : runner.outer ? "outer" : batch ? "implicit" : "autocommit";
      _M0FP45local14pg_2dlockcheck3src5rules17assess__statement(issues, runner, st, tx, parsed.statements.len, state);
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(commands, _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "tag", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_M0FP45local14pg_2dlockcheck3src5rules7command(st, state)) }, { _0: "index", _1: _M0FP45local14pg_2dlockcheck3src6common3num(idx) }, { _0: "tx", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(runner.mode === "unknown" && tx === "autocommit" ? "unknown" : tx) }, { _0: "span", _1: _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(st.span) }], 4)));
      const requests = _M0FP45local14pg_2dlockcheck3src5locks8requests(st, pg);
      let max_lock = 0;
      let online_lock = 0;
      let all_new = !(requests.len === 0);
      const _bind$5 = st.kind;
      let creating;
      if (_bind$5.$tag === 7) {
        const _CreateTable = _bind$5;
        const _n = _CreateTable._0;
        creating = _M0MP45local14pg_2dlockcheck3src7catalog5State3key(state, _n);
      } else {
        creating = undefined;
      }
      const _bind$6 = requests.len;
      const _bind$7 = requests.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$6) {
          const pair = _bind$7[_];
          const _p = max_lock;
          const _p$2 = pair._1;
          max_lock = _p > _p$2 ? _p : _p$2;
          let is_new = _M0MP45local14pg_2dlockcheck3src7catalog5State7is__new(state, pair._0) || _M0IPC16option6OptionPB2Eq5equalGsE(creating, _M0MP45local14pg_2dlockcheck3src7catalog5State3key(state, pair._0));
          const _bind$8 = st.kind;
          if (_bind$8.$tag === 10) {
            const ix = _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src7catalog5IndexE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(state.data.indexes), (x) => x.key === _M0MP45local14pg_2dlockcheck3src7catalog5State3key(state, pair._0));
            is_new = _M0MPC16option6Option10unwrap__orGbE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src7catalog5IndexbE(ix, (x) => state.in_tx && _M0MPC15array5Array8containsGsE(state.created, x.table)), false);
          }
          if (!is_new) {
            all_new = false;
            const _p$3 = online_lock;
            const _p$4 = pair._1;
            online_lock = _p$3 > _p$4 ? _p$3 : _p$4;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP45local14pg_2dlockcheck3src5rules10standalone(st, state) && state.in_tx) {
        _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 5, 0, max_lock, _M0FP45local14pg_2dlockcheck3src5rules8pinpoint(st), idx, pg, `Transaction context: ${tx}`);
      }
      if (online_lock >= 4) {
        const limit = _M0MPC16option6Option10unwrap__orGiE(_M0MP45local14pg_2dlockcheck3src7catalog5State13lock__timeout(state), 0);
        if (limit <= 0 || limit > 5000) {
          _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 1, 0, online_lock, st.span, idx, pg, "Timeout limits waiting, not execution or all queueing");
        }
      }
      const _bind$8 = st.kind;
      let timed_work;
      switch (_bind$8.$tag) {
        case 9: {
          timed_work = true;
          break;
        }
        case 13: {
          timed_work = true;
          break;
        }
        default: {
          timed_work = online_lock >= 3;
        }
      }
      if (!all_new && (timed_work && _M0MPC16option6Option10unwrap__orGiE(_M0MP45local14pg_2dlockcheck3src7catalog5State18statement__timeout(state), 0) <= 0)) {
        _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 2, 1, online_lock, st.span, idx, pg, "Separate statement execution budget");
      }
      if (online_lock === 7) {
        const limit = _M0MPC16option6Option10unwrap__orGiE(_M0MP45local14pg_2dlockcheck3src7catalog5State13lock__timeout(state), 0);
        let wait;
        if (limit > 0) {
          const _p = long_sec > 0 ? long_sec : 0;
          const _p$2 = Math.imul(_p < 30 ? _p : 30, 1000) | 0;
          wait = limit < _p$2 ? limit : _p$2;
        } else {
          const _p = long_sec > 0 ? long_sec : 0;
          wait = Math.imul(_p < 30 ? _p : 30, 1000) | 0;
        }
        if (wait > queue_wait) {
          queue_wait = wait;
          queue_lock = 7;
          queue_timeout = _M0MP45local14pg_2dlockcheck3src7catalog5State13lock__timeout(state);
        }
      }
      const _bind$9 = st.kind;
      switch (_bind$9.$tag) {
        case 9: {
          const _CreateIndex = _bind$9;
          const _i = _CreateIndex._0;
          if (!_i.concurrent && !_M0MP45local14pg_2dlockcheck3src7catalog5State7is__new(state, _i.table)) {
            _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 3, 0, 4, st.span, idx, pg, "SHARE blocks RowExclusive writes");
          }
          break;
        }
        case 10: {
          const _DropIndex = _bind$9;
          const _cc = _DropIndex._1;
          if (!_cc && !all_new) {
            _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 4, 0, 7, st.span, idx, pg, "Unknown index owner conservatively treated as existing");
          }
          break;
        }
        case 8: {
          const _AlterTable = _bind$9;
          const _n = _AlterTable._0;
          const _actions = _AlterTable._1;
          const exempt = _M0MP45local14pg_2dlockcheck3src7catalog5State7is__new(state, _n);
          const _bind$10 = _actions.len;
          const _bind$11 = _actions.buf;
          let _tmp$3 = 0;
          while (true) {
            const _ = _tmp$3;
            if (_ < _bind$10) {
              const a = _bind$11[_];
              const lock = _M0FP45local14pg_2dlockcheck3src5locks12action__lock(a.kind, pg);
              _L: {
                _L$2: {
                  _L$3: {
                    _L$4: {
                      const _bind$12 = a.kind;
                      switch (_bind$12.$tag) {
                        case 0: {
                          const _AddColumn = _bind$12;
                          const _c = _AddColumn._0;
                          if (!exempt) {
                            if (_c.generated || (_c.serial || _M0IP016_24default__implPB2Eq10not__equalGORP45local14pg_2dlockcheck3src6parser4ExprE(_c.default_expr, undefined) && (!_M0FP45local14pg_2dlockcheck3src5rules13fast__default(_c.default_expr, pg) && _M0MPC16option6Option10unwrap__orGbE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser4ExprbE(_c.default_expr, (e) => {
                              const _p = _M0MPC16string6String9to__lower(e.raw);
                              const _p$2 = "null";
                              return !(_p === _p$2);
                            }), false)))) {
                              _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 6, 0, lock, a.span, idx, pg, _c.serial ? "SERIAL/BIGSERIAL/SMALLSERIAL (serial2/serial4/serial8) expands to NOT NULL DEFAULT nextval(...), a volatile default that rewrites existing tables" : "PG11+ non-volatile defaults are fast; now() is STABLE; unknown functions require review");
                            }
                            if (_c.not_null && !_M0FP45local14pg_2dlockcheck3src5rules13safe__default(_c.default_expr, pg)) {
                              _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 7, 0, lock, a.span, idx, pg, "Existing rows require a non-null value");
                            }
                            const _bind$13 = _c.constraints;
                            const _bind$14 = _bind$13.len;
                            const _bind$15 = _bind$13.buf;
                            let _tmp$4 = 0;
                            while (true) {
                              const _$2 = _tmp$4;
                              if (_$2 < _bind$14) {
                                const cst = _bind$15[_$2];
                                _M0FP45local14pg_2dlockcheck3src5rules11constraints(out, cst, _n, state, a.span, idx, pg);
                                _tmp$4 = _$2 + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                          }
                          break;
                        }
                        case 3: {
                          const _SetNotNull = _bind$12;
                          const _col = _SetNotNull._0;
                          if (!exempt) {
                            let dropping_proof;
                            let _p;
                            _L$5: {
                              _L$6: {
                                const _p$2 = _actions.len;
                                const _p$3 = _actions.buf;
                                let _tmp$4 = 0;
                                while (true) {
                                  const _p$4 = _tmp$4;
                                  if (_p$4 < _p$2) {
                                    const _p$5 = _p$3[_p$4];
                                    const _p$6 = _p$5.kind;
                                    let _tmp$5;
                                    if (_p$6.$tag === 8) {
                                      const _p$7 = _p$6;
                                      const _p$8 = _p$7._0;
                                      const _p$9 = state.data.checks;
                                      let _p$10;
                                      _L$7: {
                                        _L$8: {
                                          const _p$11 = _p$9.len;
                                          const _p$12 = _p$9.buf;
                                          let _tmp$6 = 0;
                                          while (true) {
                                            const _p$13 = _tmp$6;
                                            if (_p$13 < _p$11) {
                                              const _p$14 = _p$12[_p$13];
                                              if (_p$14.table === _M0MP45local14pg_2dlockcheck3src7catalog5State3key(state, _n) && (_p$14.name === _p$8 && _M0IPC16option6OptionPB2Eq5equalGsE(_p$14.column, _col))) {
                                                _p$10 = true;
                                                break _L$8;
                                              }
                                              _tmp$6 = _p$13 + 1 | 0;
                                              continue;
                                            } else {
                                              break;
                                            }
                                          }
                                          _tmp$5 = false;
                                          break _L$7;
                                        }
                                        _tmp$5 = _p$10;
                                      }
                                    } else {
                                      _tmp$5 = false;
                                    }
                                    if (_tmp$5) {
                                      _p = true;
                                      break _L$6;
                                    }
                                    _tmp$4 = _p$4 + 1 | 0;
                                    continue;
                                  } else {
                                    break;
                                  }
                                }
                                dropping_proof = false;
                                break _L$5;
                              }
                              dropping_proof = _p;
                            }
                            if (pg < 12 || (!_M0MP45local14pg_2dlockcheck3src7catalog5State17proved__not__null(state, _n, _col) || dropping_proof)) {
                              _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 8, 0, lock, a.span, idx, pg, "PG12+ skips scan only with an already validated proof");
                            }
                          }
                          break;
                        }
                        case 2: {
                          const _SetType = _bind$12;
                          const _col$2 = _SetType._0;
                          const _typ = _SetType._1;
                          const _using_expr = _SetType._3;
                          if (!exempt) {
                            const safe = _M0FP45local14pg_2dlockcheck3src5rules10safe__type(_M0MP45local14pg_2dlockcheck3src7catalog5State12column__type(state, _n, _col$2), _typ, _using_expr);
                            _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 9, safe ? 2 : 0, lock, a.span, idx, pg, safe ? "Known binary-compatible widening; AccessExclusive is still required" : "Source type or conversion is unknown or requires rewrite");
                          }
                          break;
                        }
                        case 6: {
                          const _AddConstraint = _bind$12;
                          const _c$2 = _AddConstraint._0;
                          if (!exempt) {
                            _M0FP45local14pg_2dlockcheck3src5rules11constraints(out, _c$2, _n, state, a.span, idx, pg);
                          }
                          break;
                        }
                        case 7: {
                          const _ValidateConstraint = _bind$12;
                          const _name = _ValidateConstraint._0;
                          if (!exempt) {
                            let _tmp$4;
                            if (_M0MP45local14pg_2dlockcheck3src7catalog5State20same__tx__constraint(state, _n, _name)) {
                              _tmp$4 = true;
                            } else {
                              let _tmp$5;
                              let _p;
                              _L$5: {
                                _L$6: {
                                  const _p$2 = _actions.len;
                                  const _p$3 = _actions.buf;
                                  let _tmp$6 = 0;
                                  while (true) {
                                    const _p$4 = _tmp$6;
                                    if (_p$4 < _p$2) {
                                      const _p$5 = _p$3[_p$4];
                                      const _p$6 = _p$5.kind;
                                      let _tmp$7;
                                      if (_p$6.$tag === 6) {
                                        const _p$7 = _p$6;
                                        const _p$8 = _p$7._0;
                                        _tmp$7 = _p$8.name === _name && _p$8.not_valid;
                                      } else {
                                        _tmp$7 = false;
                                      }
                                      if (_tmp$7) {
                                        _p = true;
                                        break _L$6;
                                      }
                                      _tmp$6 = _p$4 + 1 | 0;
                                      continue;
                                    } else {
                                      break;
                                    }
                                  }
                                  _tmp$5 = false;
                                  break _L$5;
                                }
                                _tmp$5 = _p;
                              }
                              _tmp$4 = _tmp$5;
                            }
                            if (_tmp$4) {
                              const _p = _M0MP45local14pg_2dlockcheck3src7catalog5State10held__mode(state);
                              _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 12, 0, _p > 5 ? _p : 5, a.span, idx, pg, "Earlier ADD lock is held to transaction end");
                            }
                          }
                          break;
                        }
                        case 1: {
                          if (!exempt) {
                            break _L$4;
                          }
                          break;
                        }
                        case 8: {
                          if (!exempt) {
                            break _L$4;
                          }
                          break;
                        }
                        case 9: {
                          if (!exempt) {
                            break _L$2;
                          }
                          break;
                        }
                        case 10: {
                          if (!exempt) {
                            break _L$2;
                          }
                          break;
                        }
                        case 11: {
                          const _Partition = _bind$12;
                          const _op = _Partition._0;
                          if ((_M0IP45local14pg_2dlockcheck3src6parser11PartitionOpPB2Eq5equal(_op, _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp18DetachConcurrently__) || _M0IP45local14pg_2dlockcheck3src6parser11PartitionOpPB2Eq5equal(_op, _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp8Finalize__)) && pg < 14) {
                            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(errors, new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic("DETACH CONCURRENTLY and FINALIZE require PG14+", a.span));
                          }
                          if (_M0IP45local14pg_2dlockcheck3src6parser11PartitionOpPB2Eq5equal(_op, _M0DTP45local14pg_2dlockcheck3src6parser11PartitionOp6Detach__) && (pg >= 14 && !exempt)) {
                            _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 17, 0, 7, a.span, idx, pg, "Regular detach preserves one transaction. Check default partitions before considering concurrent detach");
                          }
                          break;
                        }
                        case 13: {
                          unknown = unknown + 1 | 0;
                          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(errors, new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic("Unsupported ALTER action; review required", a.span));
                          break;
                        }
                      }
                      break _L$3;
                    }
                    const _bind$12 = a.kind;
                    if (_bind$12.$tag === 1) {
                      _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 15, 0, 7, a.span, idx, pg, "Application compatibility cannot be proven offline");
                    }
                  }
                  break _L;
                }
                _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 16, 0, 7, a.span, idx, pg, "Requires application rollout coordination");
              }
              _tmp$3 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        case 11: {
          if (!all_new) {
            _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 15, 0, 7, st.span, idx, pg, "Destructive contract requires application retirement");
          }
          break;
        }
        case 12: {
          const _Maintenance = _bind$9;
          const _k = _Maintenance._0;
          const _targets = _Maintenance._1;
          const _cc$2 = _Maintenance._2;
          const _full = _Maintenance._3;
          if (_k === "reindex" && (_targets.len === 0 && pg < 18)) {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(errors, new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic("Omitted database name verified only on PG18. Specify the database to check this version.", st.span));
          }
          if (_k === "truncate" || (_k === "cluster" || (_k === "vacuum" && _full || _k === "reindex" && !_cc$2))) {
            _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 18, 0, 7, st.span, idx, pg, "No online safety guarantee from a timeout alone");
          }
          if (_cc$2 && (_k === "reindex" && pg < 12)) {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(errors, new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic("REINDEX CONCURRENTLY requires PG12+", st.span));
          }
          break;
        }
        case 14: {
          const _Lock = _bind$9;
          const _m = _Lock._1;
          if (_M0FP45local14pg_2dlockcheck3src5locks4mode(_m) >= 6) {
            _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 20, 0, _M0FP45local14pg_2dlockcheck3src5locks4mode(_m), st.span, idx, pg, "Explicit high-conflict lock");
          }
          break;
        }
        case 15: {
          unknown = unknown + 1 | 0;
          break;
        }
      }
      const before = _M0MP45local14pg_2dlockcheck3src7catalog5State4json(state);
      const notes = promote ? new _M0TPB5ArrayGsE([], 0) : _M0MP45local14pg_2dlockcheck3src7catalog5State5apply(state, st, pg);
      _L: {
        _L$2: {
          const _bind$12 = st.kind;
          switch (_bind$12.$tag) {
            case 0: {
              explicit = true;
              break;
            }
            case 1: {
              break _L$2;
            }
            case 2: {
              break _L$2;
            }
          }
          break _L;
        }
        explicit = false;
      }
      let _tmp$4;
      if (state.in_tx) {
        let _tmp$5;
        if (state.dml) {
          const _p = state.ddl;
          _tmp$5 = !(_p.len === 0);
        } else {
          _tmp$5 = false;
        }
        _tmp$4 = _tmp$5;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 19, 0, _M0MP45local14pg_2dlockcheck3src7catalog5State10held__mode(state), st.span, idx, pg, "Order-independent DDL + UPDATE/DELETE detection");
      }
      if (state.in_tx && state.ddl.len > 1) {
        _M0FP45local14pg_2dlockcheck3src5rules4emit(out, 20, 0, _M0MP45local14pg_2dlockcheck3src7catalog5State10held__mode(state), st.span, idx, pg, "Multiple relations; inspect consistent lock acquisition order");
      }
      const _bind$12 = notes.len;
      const _bind$13 = notes.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$12) {
          const note = _bind$13[_];
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(errors, new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic(note, st.span));
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$6 = { _0: "statement_index", _1: _M0FP45local14pg_2dlockcheck3src6common3num(idx) };
      const _tmp$7 = { _0: "kind", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_M0MP45local14pg_2dlockcheck3src6parser9Statement3tag(st)) };
      const _tmp$8 = { _0: "raw", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(st.raw) };
      const _tmp$9 = { _0: "span", _1: _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(st.span) };
      const _bind$14 = _M0FP45local14pg_2dlockcheck3src5locks5names();
      const _bind$15 = max_lock;
      if (_bind$15 < 0 || _bind$15 >= _bind$14.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(snapshots, _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "lock_mode", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_bind$14.buf[_bind$15]) }, { _0: "lock_index", _1: _M0FP45local14pg_2dlockcheck3src6common3num(max_lock) }, { _0: "exempted_reason", _1: all_new ? _M0FP45local14pg_2dlockcheck3src6common5quote("created_in_current_tx") : "null" }, { _0: "before", _1: before }, { _0: "after", _1: _M0MP45local14pg_2dlockcheck3src7catalog5State4json(state) }], 9)));
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (state.in_tx && !explicit) {
    _M0MP45local14pg_2dlockcheck3src7catalog5State9clear__tx(state);
  }
  let _tmp$2;
  if (state.in_tx) {
    const _p = parsed.statements;
    _tmp$2 = !(_p.len === 0);
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    const _bind$4 = parsed.statements;
    const _bind$5 = parsed.statements.len - 1 | 0;
    if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(errors, new _M0TP45local14pg_2dlockcheck3src6parser15ParseDiagnostic("Explicit transaction remains open at end of script", _bind$4.buf[_bind$5].span));
  }
  const _p = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules10DiagnosticE([], 0);
  const _p$2 = out.len;
  const _p$3 = out.buf;
  let _tmp$3;
  let _tmp$4 = 0;
  while (true) {
    const _p$4 = _tmp$4;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (_M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(_p$5.severity, 0)) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p, _p$5);
      }
      _tmp$4 = _p$4 + 1 | 0;
      continue;
    } else {
      _tmp$3 = _p;
      break;
    }
  }
  const critical_count = _tmp$3.len;
  const _p$4 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules10DiagnosticE([], 0);
  const _p$5 = out.len;
  const _p$6 = out.buf;
  let _tmp$5;
  let _tmp$6 = 0;
  while (true) {
    const _p$7 = _tmp$6;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      if (_M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(_p$8.severity, 1)) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$4, _p$8);
      }
      _tmp$6 = _p$7 + 1 | 0;
      continue;
    } else {
      _tmp$5 = _p$4;
      break;
    }
  }
  const warning_count = _tmp$5.len;
  const _p$7 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules10DiagnosticE([], 0);
  const _p$8 = out.len;
  const _p$9 = out.buf;
  let _tmp$7;
  let _tmp$8 = 0;
  while (true) {
    const _p$10 = _tmp$8;
    if (_p$10 < _p$8) {
      const _p$11 = _p$9[_p$10];
      if (_M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(_p$11.severity, 2)) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$7, _p$11);
      }
      _tmp$8 = _p$10 + 1 | 0;
      continue;
    } else {
      _tmp$7 = _p$7;
      break;
    }
  }
  const info_count = _tmp$7.len;
  let complete;
  const _p$10 = parsed.statements;
  if (!(_p$10.len === 0)) {
    complete = errors.len === 0 && (unknown === 0 && (pg >= 11 && pg <= 18));
  } else {
    complete = false;
  }
  const _bind$4 = _M0FP45local14pg_2dlockcheck3src5rules9execution(sql, parsed, runner, commands, issues, out, errors, complete);
  const _bind$5 = unknown;
  const _bind$6 = _M0MP45local14pg_2dlockcheck3src7catalog5State4json(state);
  const _bind$7 = queue_lock;
  const _bind$8 = _M0FP45local14pg_2dlockcheck3src5locks11queue__json(queue_lock, long_sec, queue_timeout);
  const _bind$9 = parsed.statements.len;
  return new _M0TP45local14pg_2dlockcheck3src5rules8Analysis(_bind$4, out, snapshots, errors, _bind$5, _bind$6, _bind$8, _bind$7, critical_count, warning_count, info_count, _bind$9, complete);
}
function _M0MP45local14pg_2dlockcheck3src5rules5Issue4json(i) {
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "code", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(i.code) }, { _0: "kind", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(i.kind) }, { _0: "span", _1: _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(i.span) }, { _0: "zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(i.zh) }, { _0: "en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(i.en) }, { _0: "next_zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(i.next_zh) }, { _0: "next_en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(i.next_en) }], 7));
}
function _M0MP45local14pg_2dlockcheck3src5rules9Execution4json(e) {
  const r = e.runner;
  const _tmp = { _0: "runner", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(r.mode) };
  const _tmp$2 = { _0: "splitter", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(r.splitter) };
  const _tmp$3 = { _0: "send", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(r.send) };
  let _tmp$4;
  if (r.mode === "unknown") {
    _tmp$4 = "null";
  } else {
    const _p = r.outer;
    _tmp$4 = _p ? "true" : "false";
  }
  const _tmp$5 = { _0: "outer_transaction", _1: _tmp$4 };
  const _tmp$6 = { _0: "connection", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(r.mode === "unknown" ? "unknown" : "same_session") };
  const _tmp$7 = { _0: "compatibility", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(e.compatibility) };
  const _p = e.review_required;
  const _tmp$8 = { _0: "review_required", _1: _p ? "true" : "false" };
  const _tmp$9 = { _0: "units", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(e.units) };
  const _p$2 = e.issues;
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp$10 = 0;
  while (true) {
    const _p$6 = _tmp$10;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = _M0MP45local14pg_2dlockcheck3src5rules5Issue4json(_p$7);
      _p$3.buf[_p$6] = _p$8;
      _tmp$10 = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp, _tmp$2, _tmp$3, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "issues", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(_p$3) }], 9));
}
function _M0MP45local14pg_2dlockcheck3src5rules8Analysis4json(a, pg) {
  const _p = a.diagnostics;
  const _p$2 = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5rules10DiagnosticE([], 0);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp$2;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      let _tmp$3;
      if (_M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(_p$6.severity, 0)) {
        const _p$7 = _p$6.rule_id;
        const _p$8 = "PG005";
        _tmp$3 = !(_p$7 === _p$8);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p$2, _p$6);
      }
      _tmp$2 = _p$5 + 1 | 0;
      continue;
    } else {
      _tmp = _p$2;
      break;
    }
  }
  const lock_critical = _tmp.len;
  const _tmp$3 = { _0: "critical", _1: _M0FP45local14pg_2dlockcheck3src6common3num(lock_critical) };
  const _tmp$4 = { _0: "warnings", _1: _M0FP45local14pg_2dlockcheck3src6common3num(a.warning_count) };
  const _p$5 = a.complete;
  const _tmp$5 = { _0: "lock_risk", _1: _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp$3, _tmp$4, { _0: "coverage_complete", _1: _p$5 ? "true" : "false" }], 3)) };
  const _tmp$6 = { _0: "execution", _1: _M0MP45local14pg_2dlockcheck3src5rules9Execution4json(a.execution) };
  const _tmp$7 = { _0: "pg_version", _1: _M0FP45local14pg_2dlockcheck3src6common3num(pg) };
  const _tmp$8 = { _0: "status", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(a.execution.compatibility === "conflict" ? "EXECUTION CONFLICT" : a.execution.compatibility === "conditional" ? "CONDITIONAL" : a.execution.review_required ? "REVIEW REQUIRED" : a.critical_count > 0 ? "OUTAGE RISK" : !a.complete ? "REVIEW REQUIRED" : a.warning_count > 0 ? "CAUTION" : "SAFE") };
  const _p$6 = a.complete;
  const _tmp$9 = { _0: "complete", _1: _p$6 ? "true" : "false" };
  const _tmp$10 = { _0: "critical_count", _1: _M0FP45local14pg_2dlockcheck3src6common3num(a.critical_count) };
  const _tmp$11 = { _0: "warning_count", _1: _M0FP45local14pg_2dlockcheck3src6common3num(a.warning_count) };
  const _tmp$12 = { _0: "info_count", _1: _M0FP45local14pg_2dlockcheck3src6common3num(a.info_count) };
  const _tmp$13 = { _0: "statement_count", _1: _M0FP45local14pg_2dlockcheck3src6common3num(a.statement_count) };
  const _tmp$14 = { _0: "unknown_count", _1: _M0FP45local14pg_2dlockcheck3src6common3num(a.unknown_count) };
  const _p$7 = a.diagnostics;
  const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$7.len);
  const _p$9 = _p$7.len;
  const _p$10 = _p$7.buf;
  let _tmp$15 = 0;
  while (true) {
    const _p$11 = _tmp$15;
    if (_p$11 < _p$9) {
      const _p$12 = _p$10[_p$11];
      const _p$13 = _M0MP45local14pg_2dlockcheck3src5rules10Diagnostic4json(_p$12);
      _p$8.buf[_p$11] = _p$13;
      _tmp$15 = _p$11 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$16 = { _0: "diagnostics", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(_p$8) };
  const _p$11 = a.parse_errors;
  const _p$12 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$11.len);
  const _p$13 = _p$11.len;
  const _p$14 = _p$11.buf;
  let _tmp$17 = 0;
  while (true) {
    const _p$15 = _tmp$17;
    if (_p$15 < _p$13) {
      const _p$16 = _p$14[_p$15];
      const _p$17 = _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "message", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_p$16.message) }, { _0: "span", _1: _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(_p$16.span) }], 2));
      _p$12.buf[_p$15] = _p$17;
      _tmp$17 = _p$15 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_M0MP45local14pg_2dlockcheck3src5rules8Analysis4jsonN5tupleS3617, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$16, { _0: "parse_diagnostics", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(_p$12) }, { _0: "snapshots", _1: _M0FP45local14pg_2dlockcheck3src6common3arr(a.snapshots) }, { _0: "final_catalog", _1: a.final_state }, { _0: "queue_timeline", _1: a.queue }, { _0: "scope", _1: _M0FP45local14pg_2dlockcheck3src6common5quote("Static script-only model; no data, real catalog, application compatibility or migration success proof") }], 17));
}
function _M0FP45local14pg_2dlockcheck3src8rewriter5ident(s) {
  return `\"${_M0MPC16string6String12replace__all(s, _M0FP45local14pg_2dlockcheck3src8rewriter5identN6recordS3624, _M0FP45local14pg_2dlockcheck3src8rewriter5identN6recordS3625)}\"`;
}
function _M0FP45local14pg_2dlockcheck3src8rewriter5fresh(sql, seed) {
  let i = seed;
  while (true) {
    if (_M0MPC16string6String8contains(sql, _M0IPC16string6StringPB12ToStringView16to__string__view(`pglock_${_M0MPC13int3Int18to__string_2einner(i, 10)}`))) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `pglock_${_M0MPC13int3Int18to__string_2einner(i, 10)}`;
}
function _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, label, sql) {
  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, `\n-- ${label}\n${sql};`);
}
function _M0FP45local14pg_2dlockcheck3src8rewriter9not__null(out, n, col, name, pg) {
  const t = `ALTER TABLE ${_M0MP45local14pg_2dlockcheck3src6parser4Name3sql(n)}`;
  if (pg >= 18) {
    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand)", `${t} ADD CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(name)} NOT NULL ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(col)} NOT VALID`);
    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 2 (Validate / Concurrent Index)", `${t} VALIDATE CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(name)}`);
    return;
  } else {
    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand)", `${t} ADD CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(name)} CHECK (${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(col)} IS NOT NULL) NOT VALID`);
    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 2 (Validate / Concurrent Index)", `${t} VALIDATE CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(name)}`);
    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 3 (Contract)", `${t} ALTER COLUMN ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(col)} SET NOT NULL`);
    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 3 (Contract)", `${t} DROP CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(name)}`);
    return;
  }
}
function _M0FP45local14pg_2dlockcheck3src8rewriter12guard__linesN12has__sessionS3640(parsed, name) {
  const _p = parsed.statements;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _p$5.kind;
      let _tmp$2;
      if (_p$6.$tag === 6) {
        const _p$7 = _p$6;
        const _p$8 = _p$7._0;
        const _p$9 = _p$7._2;
        if (_p$9 === false) {
          _tmp$2 = _p$8 === name;
        } else {
          _tmp$2 = false;
        }
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        return true;
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP45local14pg_2dlockcheck3src8rewriter12guard__lines(parsed) {
  const out = new _M0TPB5ArrayGsE([], 0);
  if (!_M0FP45local14pg_2dlockcheck3src8rewriter12guard__linesN12has__sessionS3640(parsed, "lock_timeout")) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, "SET lock_timeout = '2s';");
  }
  if (!_M0FP45local14pg_2dlockcheck3src8rewriter12guard__linesN12has__sessionS3640(parsed, "statement_timeout")) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, "SET statement_timeout = '30s';");
  }
  const adds_timeouts = !(out.len === 0);
  if (adds_timeouts) {
    _M0MPC15array5Array6insertGsE(out, 0, "-- Use one connection.\n-- Stop on the first error.");
  }
  return out;
}
function _M0FP45local14pg_2dlockcheck3src8rewriter4hold(sql, zh, en) {
  const _bind = new _M0TPB5ArrayGsE([zh], 1);
  const _bind$2 = new _M0TPB5ArrayGsE([en], 1);
  const _bind$3 = new _M0TPB5ArrayGsE([], 0);
  return new _M0TP45local14pg_2dlockcheck3src8rewriter4Plan(sql, sql, _bind$2, _bind, _bind$3, false, false);
}
function _M0FP45local14pg_2dlockcheck3src8rewriter15ordinary__index(st) {
  const _bind = st.kind;
  if (_bind.$tag === 9) {
    const _CreateIndex = _bind;
    const _ix = _CreateIndex._0;
    if (_ix.unique || (_ix.conditional || (_ix.partial || (!_ix.simple || _ix.concurrent)))) {
      return false;
    }
    const tokens = _M0FP45local14pg_2dlockcheck3src5lexer3lex(st.raw).tokens;
    if (tokens.len > 2) {
      let _tmp;
      if (1 >= tokens.len) {
        $panic();
      }
      if (tokens.buf[1].norm === "index") {
        let _tmp$2;
        const _bind$2 = tokens.len - 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= tokens.len) {
          $panic();
        }
        if (tokens.buf[_bind$2].text === ")") {
          let _tmp$3;
          const _p = new _M0TPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenE([], 0);
          const _p$2 = tokens.len;
          const _p$3 = tokens.buf;
          let _tmp$4;
          let _tmp$5 = 0;
          while (true) {
            const _p$4 = _tmp$5;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              if (_p$5.text === ")") {
                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(_p, _p$5);
              }
              _tmp$5 = _p$4 + 1 | 0;
              continue;
            } else {
              _tmp$4 = _p;
              break;
            }
          }
          if (_tmp$4.len === 1) {
            let _tmp$6;
            let _p$4;
            _L: {
              _L$2: {
                const _p$5 = tokens.len;
                const _p$6 = tokens.buf;
                let _tmp$7 = 0;
                while (true) {
                  const _p$7 = _tmp$7;
                  if (_p$7 < _p$5) {
                    const _p$8 = _p$6[_p$7];
                    if (_M0IP45local14pg_2dlockcheck3src5lexer9TokenKindPB2Eq5equal(_p$8.kind, 0) && _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["using", "only", "include", "with", "tablespace"], 5), _p$8.norm)) {
                      _p$4 = true;
                      break _L$2;
                    }
                    _tmp$7 = _p$7 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$6 = false;
                break _L;
              }
              _tmp$6 = _p$4;
            }
            _tmp$3 = !_tmp$6;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      return _tmp;
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function _M0FP45local14pg_2dlockcheck3src8rewriter8generate(sql, pg, analysis, parsed) {
  const manual = new _M0TPB5ArrayGsE([], 0);
  const manual_zh = new _M0TPB5ArrayGsE([], 0);
  const deferred = new _M0TPB5ArrayGsE([], 0);
  const out = _M0FP45local14pg_2dlockcheck3src8rewriter12guard__lines(parsed);
  const adds_timeouts = !(out.len === 0);
  const state = _M0FP45local14pg_2dlockcheck3src7catalog7initial();
  let split_transactions = false;
  const _p = parsed.statements;
  let control;
  let _p$2;
  _L: {
    _L$2: {
      const _p$3 = _p.len;
      const _p$4 = _p.buf;
      let _tmp = 0;
      while (true) {
        const _p$5 = _tmp;
        if (_p$5 < _p$3) {
          const _p$6 = _p$4[_p$5];
          const _p$7 = _p$6.kind;
          let _tmp$2;
          switch (_p$7.$tag) {
            case 2: {
              _tmp$2 = true;
              break;
            }
            case 5: {
              _tmp$2 = true;
              break;
            }
            case 3: {
              _tmp$2 = true;
              break;
            }
            case 4: {
              _tmp$2 = true;
              break;
            }
            default: {
              _tmp$2 = false;
            }
          }
          if (_tmp$2) {
            _p$2 = true;
            break _L$2;
          }
          _tmp = _p$5 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      control = false;
      break _L;
    }
    control = _p$2;
  }
  const _bind = _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5rules5IssueE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(analysis.execution.issues), (i) => _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["EX009", "EX010", "EX011", "EX012", "EX013", "EX014", "EX015"], 7), i.code));
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _issue = _Some;
    return _M0FP45local14pg_2dlockcheck3src8rewriter4hold(sql, _issue.next_zh, _issue.next_en);
  }
  let _tmp;
  if (!analysis.complete) {
    _tmp = true;
  } else {
    let _tmp$2;
    if (control) {
      _tmp$2 = true;
    } else {
      const _p$3 = analysis.execution.issues;
      let _tmp$3;
      let _p$4;
      _L$2: {
        _L$3: {
          const _p$5 = _p$3.len;
          const _p$6 = _p$3.buf;
          let _tmp$4 = 0;
          while (true) {
            const _p$7 = _tmp$4;
            if (_p$7 < _p$5) {
              const _p$8 = _p$6[_p$7];
              if (_p$8.code === "EX007" || (_p$8.code === "EX003" || _p$8.code === "EX005")) {
                _p$4 = true;
                break _L$3;
              }
              _tmp$4 = _p$7 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$3 = false;
          break _L$2;
        }
        _tmp$3 = _p$4;
      }
      _tmp$2 = _tmp$3;
    }
    _tmp = _tmp$2;
  }
  if (_tmp) {
    return _M0FP45local14pg_2dlockcheck3src8rewriter4hold(sql, "请先确认语法、分句和事务边界，再决定是否改写。", "Resolve parse, coverage and transaction uncertainties before rewriting.");
  }
  const _p$3 = analysis.diagnostics;
  let changes_ddl;
  let _p$4;
  _L$2: {
    _L$3: {
      const _p$5 = _p$3.len;
      const _p$6 = _p$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$7 = _tmp$2;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          let _tmp$3;
          if (_M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(_p$8.severity, 0)) {
            let _tmp$4;
            const _p$9 = _p$8.rule_id;
            const _p$10 = "PG001";
            if (!(_p$9 === _p$10)) {
              let _tmp$5;
              const _p$11 = _p$8.rule_id;
              const _p$12 = "PG005";
              if (!(_p$11 === _p$12)) {
                const _p$13 = _p$8.rule_id;
                const _p$14 = "PG012";
                _tmp$5 = !(_p$13 === _p$14);
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            _p$4 = true;
            break _L$3;
          }
          _tmp$2 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      changes_ddl = false;
      break _L$2;
    }
    changes_ddl = _p$4;
  }
  const _p$5 = parsed.statements;
  let explicit;
  let _p$6;
  _L$3: {
    _L$4: {
      const _p$7 = _p$5.len;
      const _p$8 = _p$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$9 = _tmp$2;
        if (_p$9 < _p$7) {
          const _p$10 = _p$8[_p$9];
          const _p$11 = _p$10.kind;
          let _tmp$3;
          if (_p$11.$tag === 0) {
            _tmp$3 = true;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            _p$6 = true;
            break _L$4;
          }
          _tmp$2 = _p$9 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      explicit = false;
      break _L$3;
    }
    explicit = _p$6;
  }
  let needs_split;
  if (explicit) {
    const _p$7 = analysis.diagnostics;
    let _tmp$2;
    let _p$8;
    _L$4: {
      _L$5: {
        const _p$9 = _p$7.len;
        const _p$10 = _p$7.buf;
        let _tmp$3 = 0;
        while (true) {
          const _p$11 = _tmp$3;
          if (_p$11 < _p$9) {
            const _p$12 = _p$10[_p$11];
            if (_p$12.rule_id === "PG005" || _p$12.rule_id === "PG012") {
              _p$8 = true;
              break _L$5;
            }
            _tmp$3 = _p$11 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = false;
        break _L$4;
      }
      _tmp$2 = _p$8;
    }
    needs_split = _tmp$2;
  } else {
    needs_split = false;
  }
  if (analysis.critical_count === 0 || !changes_ddl && !needs_split) {
    const keep = analysis.critical_count === 0 || (analysis.execution.review_required || !adds_timeouts);
    return new _M0TP45local14pg_2dlockcheck3src8rewriter4Plan(sql, keep ? sql : `${_M0MPC15array5Array4joinGsE(out, _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3665)}\n${sql}`, new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGsE([], 0), false, true);
  }
  const _bind$2 = parsed.statements;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const st = _bind$4[_];
      const _bind$5 = st.kind;
      switch (_bind$5.$tag) {
        case 9: {
          const _CreateIndex = _bind$5;
          const _i = _CreateIndex._0;
          if (!_i.concurrent && !_M0FP45local14pg_2dlockcheck3src8rewriter15ordinary__index(st)) {
            return _M0FP45local14pg_2dlockcheck3src8rewriter4hold(sql, "并发创建失败可能留下无效索引。先核对唯一性、表达式、索引选项和同名对象，再决定如何创建及重试。", "A failed concurrent build can leave an invalid index. Verify uniqueness, expressions, options and existing names before planning a retry.");
          }
          break;
        }
        case 12: {
          const _Maintenance = _bind$5;
          const _x = _Maintenance._0;
          if (_x === "reindex") {
            const _x$2 = _Maintenance._2;
            if (_x$2 === false) {
              return _M0FP45local14pg_2dlockcheck3src8rewriter4hold(sql, "并发重建可能跳过排斥约束索引，或在指定该索引时失败。先核对重建范围与索引类型，保留原有并发选项。", "Concurrent REINDEX may skip exclusion indexes or fail on a named one. Check the scope and index types. Keep the original concurrency options.");
            }
          }
          break;
        }
        case 10: {
          const _DropIndex = _bind$5;
          const _x$2 = _DropIndex._1;
          if (_x$2 === false) {
            return _M0FP45local14pg_2dlockcheck3src8rewriter4hold(sql, "并发删除受分区类型、约束依赖和 CASCADE 限制。核对实际索引及依赖，保留原删除条件。", "Concurrent drops have partition, dependency and CASCADE restrictions. Check the index and preserve the original drop conditions.");
          }
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3;
  if (!explicit) {
    let _tmp$4;
    const _p$7 = analysis.diagnostics;
    let _tmp$5;
    let _p$8;
    _L$4: {
      _L$5: {
        const _p$9 = _p$7.len;
        const _p$10 = _p$7.buf;
        let _tmp$6 = 0;
        while (true) {
          const _p$11 = _tmp$6;
          if (_p$11 < _p$9) {
            const _p$12 = _p$10[_p$11];
            if (!(_M0IP016_24default__implPB2Eq10not__equalGRP45local14pg_2dlockcheck3src5rules8SeverityE(_p$12.severity, 0) || _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["PG001", "PG003", "PG005", "PG012"], 4), _p$12.rule_id))) {
              _p$8 = false;
              break _L$5;
            }
            _tmp$6 = _p$11 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$5 = true;
        break _L$4;
      }
      _tmp$5 = _p$8;
    }
    if (_tmp$5) {
      let _tmp$6;
      const _p$9 = parsed.statements;
      let _tmp$7;
      let _p$10;
      _L$5: {
        _L$6: {
          const _p$11 = _p$9.len;
          const _p$12 = _p$9.buf;
          let _tmp$8 = 0;
          while (true) {
            const _p$13 = _tmp$8;
            if (_p$13 < _p$11) {
              const _p$14 = _p$12[_p$13];
              const _p$15 = _p$14.kind;
              let _tmp$9;
              switch (_p$15.$tag) {
                case 9: {
                  _tmp$9 = true;
                  break;
                }
                case 6: {
                  const _p$16 = _p$15;
                  const _p$17 = _p$16._2;
                  if (_p$17 === false) {
                    _tmp$9 = true;
                  } else {
                    _tmp$9 = false;
                  }
                  break;
                }
                case 8: {
                  _tmp$9 = true;
                  break;
                }
                case 7: {
                  _tmp$9 = true;
                  break;
                }
                default: {
                  _tmp$9 = false;
                }
              }
              if (!_tmp$9) {
                _p$10 = false;
                break _L$6;
              }
              _tmp$8 = _p$13 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$7 = true;
          break _L$5;
        }
        _tmp$7 = _p$10;
      }
      if (_tmp$7) {
        const _p$11 = parsed.statements;
        let _tmp$8;
        let _p$12;
        _L$6: {
          _L$7: {
            const _p$13 = _p$11.len;
            const _p$14 = _p$11.buf;
            let _tmp$9 = 0;
            while (true) {
              const _p$15 = _tmp$9;
              if (_p$15 < _p$13) {
                const _p$16 = _p$14[_p$15];
                const _p$17 = _p$16.kind;
                let _tmp$10;
                if (_p$17.$tag === 9) {
                  _tmp$10 = true;
                } else {
                  _tmp$10 = false;
                }
                if (_tmp$10) {
                  _p$12 = true;
                  break _L$7;
                }
                _tmp$9 = _p$15 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$8 = false;
            break _L$6;
          }
          _tmp$8 = _p$12;
        }
        _tmp$6 = _tmp$8;
      } else {
        _tmp$6 = false;
      }
      _tmp$4 = _tmp$6;
    } else {
      _tmp$4 = false;
    }
    _tmp$3 = _tmp$4;
  } else {
    _tmp$3 = false;
  }
  if (_tmp$3) {
    const parts = new _M0TPB5ArrayGsE([], 0);
    let pos = 0;
    const _bind$5 = parsed.statements;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$6) {
        const st = _bind$7[_];
        const _bind$8 = st.kind;
        if (_bind$8.$tag === 9) {
          const _CreateIndex = _bind$8;
          const _ix = _CreateIndex._0;
          if (!_ix.concurrent) {
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(parts, _M0FP45local14pg_2dlockcheck3src6common5slice(sql, pos, st.span.start_offset));
            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(parts, _M0FP45local14pg_2dlockcheck3src6parser25render__index__concurrent(st.raw));
            pos = st.span.end_offset;
          }
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(parts, _M0FP45local14pg_2dlockcheck3src6common5slice(sql, pos, sql.length));
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, _M0MPC15array5Array4joinGsE(parts, _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3666));
    const _bind$8 = _M0MPC15array5Array4joinGsE(out, _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3667);
    const _bind$9 = new _M0TPB5ArrayGsE([], 0);
    const _bind$10 = new _M0TPB5ArrayGsE([], 0);
    const _bind$11 = new _M0TPB5ArrayGsE([], 0);
    return new _M0TP45local14pg_2dlockcheck3src8rewriter4Plan(sql, _bind$8, _bind$9, _bind$10, _bind$11, false, true);
  }
  let split_statement = false;
  const _bind$5 = parsed.statements;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$4 = 0;
  while (true) {
    const idx = _tmp$4;
    if (idx < _bind$6) {
      const st = _bind$7[idx];
      _L$4: {
        const base = Math.imul(idx + 1 | 0, 100) | 0;
        _L$5: {
          _L$6: {
            _L$7: {
              _L$8: {
                _L$9: {
                  _L$10: {
                    _L$11: {
                      _L$12: {
                        const _bind$8 = st.kind;
                        switch (_bind$8.$tag) {
                          case 0: {
                            break _L$12;
                          }
                          case 1: {
                            break _L$12;
                          }
                          case 6: {
                            const _Setting = _bind$8;
                            const _is_local = _Setting._2;
                            if (_is_local) {
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "事务拆分后，需为原有 SET LOCAL 重新确定作用域。请对照待审 SQL。");
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "SET LOCAL scope needs review after transaction splitting.");
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${st.raw};`);
                            } else {
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, `${st.raw};`);
                            }
                            break;
                          }
                          case 9: {
                            const _CreateIndex = _bind$8;
                            const _i = _CreateIndex._0;
                            const raw = st.raw;
                            if (_i.concurrent) {
                              _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 2 (Validate / Concurrent Index)", raw);
                            } else {
                              const quoted_name = _M0MP45local14pg_2dlockcheck3src6parser4Name3sql(_i.name);
                              const orig = _M0FP45local14pg_2dlockcheck3src6parser25render__index__concurrent(raw);
                              if (orig === "") {
                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "核对索引语法和名称。");
                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, `Index syntax needs manual review: ${quoted_name}`);
                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${raw};`);
                              } else {
                                _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 2 (Validate / Concurrent Index)", orig);
                              }
                            }
                            break;
                          }
                          case 10: {
                            _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, `${st.raw};`);
                            break;
                          }
                          case 8: {
                            const _AlterTable = _bind$8;
                            const _n = _AlterTable._0;
                            const _actions = _AlterTable._1;
                            if (_actions.len > 1) {
                              split_statement = true;
                            }
                            if (_M0FP45local14pg_2dlockcheck3src6parser12has__keyword(st.raw, "only") || _M0FP45local14pg_2dlockcheck3src6parser12has__keyword(st.raw, "if")) {
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "请保留条件和 ONLY 的作用范围，单独核对这条 ALTER。");
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Keep conditional or ONLY table scope intact. Review this ALTER separately.");
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${st.raw};`);
                              break _L$4;
                            }
                            const table = `ALTER TABLE ${_M0MP45local14pg_2dlockcheck3src6parser4Name3sql(_n)}`;
                            const _bind$9 = _actions.len;
                            const _bind$10 = _actions.buf;
                            let _tmp$5 = 0;
                            while (true) {
                              const ai = _tmp$5;
                              if (ai < _bind$9) {
                                const a = _bind$10[ai];
                                _L$13: {
                                  const name = _M0FP45local14pg_2dlockcheck3src8rewriter5fresh(sql, base + ai | 0);
                                  _L$14: {
                                    _L$15: {
                                      _L$16: {
                                        _L$17: {
                                          const _bind$11 = a.kind;
                                          switch (_bind$11.$tag) {
                                            case 3: {
                                              const _SetNotNull = _bind$11;
                                              const _col = _SetNotNull._0;
                                              if (pg < 12) {
                                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "PG11 无法用 CHECK 证明跳过 SET NOT NULL 的扫描，请另选执行窗口。");
                                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "PG11 cannot avoid the final SET NOT NULL scan using a CHECK proof; schedule contract separately.");
                                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${table} ${a.raw};`);
                                              } else {
                                                split_statement = true;
                                                _M0FP45local14pg_2dlockcheck3src8rewriter9not__null(out, _n, _col, name, pg);
                                              }
                                              break;
                                            }
                                            case 6: {
                                              const _AddConstraint = _bind$11;
                                              const _c = _AddConstraint._0;
                                              if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 3) || (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 2) || _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 4))) {
                                                if (_c.not_valid) {
                                                  _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand)", `${table} ${a.raw}`);
                                                  break _L$13;
                                                }
                                                split_statement = true;
                                                const cname = _c.name === "" ? name : _c.name;
                                                let _tmp$6;
                                                if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 2)) {
                                                  let _tmp$7;
                                                  if (!_M0MP45local14pg_2dlockcheck3src7catalog5State13index__covers(state, _n, _c.columns)) {
                                                    const _p$7 = _c.columns;
                                                    _tmp$7 = !(_p$7.len === 0);
                                                  } else {
                                                    _tmp$7 = false;
                                                  }
                                                  _tmp$6 = _tmp$7;
                                                } else {
                                                  _tmp$6 = false;
                                                }
                                                if (_tmp$6) {
                                                  const _tmp$7 = _M0FP45local14pg_2dlockcheck3src8rewriter5ident(`${name}_fk`);
                                                  const _tmp$8 = _M0MP45local14pg_2dlockcheck3src6parser4Name3sql(_n);
                                                  const _p$7 = _c.columns;
                                                  const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$7.len);
                                                  const _p$9 = _p$7.len;
                                                  const _p$10 = _p$7.buf;
                                                  let _tmp$9 = 0;
                                                  while (true) {
                                                    const _p$11 = _tmp$9;
                                                    if (_p$11 < _p$9) {
                                                      const _p$12 = _p$10[_p$11];
                                                      const _p$13 = _M0FP45local14pg_2dlockcheck3src8rewriter5ident(_p$12);
                                                      _p$8.buf[_p$11] = _p$13;
                                                      _tmp$9 = _p$11 + 1 | 0;
                                                      continue;
                                                    } else {
                                                      break;
                                                    }
                                                  }
                                                  _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand — Supporting Concurrent Index)", `CREATE INDEX CONCURRENTLY ${_tmp$7} ON ${_tmp$8} (${_M0MPC15array5Array4joinGsE(_p$8, _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3668)})`);
                                                }
                                                const raw$2 = _c.name === "" ? `CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(cname)} ${_c.raw}` : _c.raw;
                                                _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand)", `${table} ADD ${raw$2}${_c.not_valid ? "" : " NOT VALID"}`);
                                                const _bind$12 = _M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(parsed.statements, idx + 1 | 0);
                                                let adjacent;
                                                if (_bind$12 === undefined) {
                                                  adjacent = false;
                                                } else {
                                                  const _Some = _bind$12;
                                                  const _x = _Some;
                                                  const _x$2 = _x.kind;
                                                  if (_x$2.$tag === 8) {
                                                    const _AlterTable$2 = _x$2;
                                                    const _t = _AlterTable$2._0;
                                                    const _x$3 = _AlterTable$2._1;
                                                    if (_x$3.len === 1) {
                                                      const _x$4 = _x$3.buf[0];
                                                      const _x$5 = _x$4.kind;
                                                      if (_x$5.$tag === 7) {
                                                        const _ValidateConstraint = _x$5;
                                                        const _v = _ValidateConstraint._0;
                                                        if (_actions.len === 1) {
                                                          let _tmp$7;
                                                          const _p$7 = _c.name;
                                                          const _p$8 = "";
                                                          if (!(_p$7 === _p$8)) {
                                                            _tmp$7 = _M0IP45local14pg_2dlockcheck3src6parser4NamePB2Eq5equal(_t, _n) && _v === cname;
                                                          } else {
                                                            _tmp$7 = false;
                                                          }
                                                          adjacent = _tmp$7;
                                                        } else {
                                                          adjacent = false;
                                                        }
                                                      } else {
                                                        adjacent = false;
                                                      }
                                                    } else {
                                                      adjacent = false;
                                                    }
                                                  } else {
                                                    adjacent = false;
                                                  }
                                                }
                                                if (!adjacent) {
                                                  _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 2 (Validate / Concurrent Index)", `${table} VALIDATE CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(cname)}`);
                                                }
                                              } else {
                                                if ((_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 1) || _M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 0)) && _M0IPC16option6OptionPB2Eq5equalGRP45local14pg_2dlockcheck3src6parser4NameE(_c.using_index, undefined)) {
                                                  split_statement = true;
                                                  if (_M0FP45local14pg_2dlockcheck3src6parser12has__keyword(_c.raw, "deferrable") || (_M0FP45local14pg_2dlockcheck3src6parser12has__keyword(_c.raw, "nulls") || (_M0FP45local14pg_2dlockcheck3src6parser12has__keyword(_c.raw, "include") || (_M0FP45local14pg_2dlockcheck3src6parser12has__keyword(_c.raw, "tablespace") || _M0FP45local14pg_2dlockcheck3src6parser12has__keyword(_c.raw, "with"))))) {
                                                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "先核对 UNIQUE 的选项，再决定能否用索引替代。");
                                                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Review UNIQUE options before replacing the constraint with an index.");
                                                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${table} ${a.raw};`);
                                                  } else {
                                                    if (_M0IP45local14pg_2dlockcheck3src6parser14ConstraintKindPB2Eq5equal(_c.kind, 0)) {
                                                      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "PRIMARY KEY 可能额外设置非空约束。先验证各键列的非空性。");
                                                      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "PRIMARY KEY may additionally SET NOT NULL; validate not-null proofs for every key column first.");
                                                      _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${table} ${a.raw};`);
                                                    } else {
                                                      const cname = _c.name === "" ? name : _c.name;
                                                      const _tmp$6 = _M0FP45local14pg_2dlockcheck3src8rewriter5ident(`${name}_uq`);
                                                      const _tmp$7 = _M0MP45local14pg_2dlockcheck3src6parser4Name3sql(_n);
                                                      const _p$7 = _c.columns;
                                                      const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGRP45local14pg_2dlockcheck3src6parser6ColumnE(_p$7.len);
                                                      const _p$9 = _p$7.len;
                                                      const _p$10 = _p$7.buf;
                                                      let _tmp$8 = 0;
                                                      while (true) {
                                                        const _p$11 = _tmp$8;
                                                        if (_p$11 < _p$9) {
                                                          const _p$12 = _p$10[_p$11];
                                                          const _p$13 = _M0FP45local14pg_2dlockcheck3src8rewriter5ident(_p$12);
                                                          _p$8.buf[_p$11] = _p$13;
                                                          _tmp$8 = _p$11 + 1 | 0;
                                                          continue;
                                                        } else {
                                                          break;
                                                        }
                                                      }
                                                      _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 2 (Validate / Concurrent Index)", `CREATE UNIQUE INDEX CONCURRENTLY ${_tmp$6} ON ${_tmp$7} (${_M0MPC15array5Array4joinGsE(_p$8, _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3669)})`);
                                                      _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 3 (Contract)", `${table} ADD CONSTRAINT ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(cname)} UNIQUE USING INDEX ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(`${name}_uq`)}`);
                                                    }
                                                  }
                                                } else {
                                                  break _L$15;
                                                }
                                              }
                                              break;
                                            }
                                            case 7: {
                                              _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 2 (Validate / Concurrent Index)", `${table} ${a.raw}`);
                                              break;
                                            }
                                            case 0: {
                                              const _AddColumn = _bind$11;
                                              const _c$2 = _AddColumn._0;
                                              if (_c$2.generated || (_c$2.serial || (_M0IP016_24default__implPB2Eq10not__equalGORP45local14pg_2dlockcheck3src6parser4ExprE(_c$2.default_expr, undefined) && !_M0FP45local14pg_2dlockcheck3src5rules13fast__default(_c$2.default_expr, pg) || _c$2.not_null && !_M0FP45local14pg_2dlockcheck3src5rules13safe__default(_c$2.default_expr, pg)))) {
                                                let _tmp$6;
                                                if (_c$2.generated) {
                                                  _tmp$6 = true;
                                                } else {
                                                  let _tmp$7;
                                                  if (_c$2.serial) {
                                                    _tmp$7 = true;
                                                  } else {
                                                    const _p$7 = _c$2.constraints;
                                                    _tmp$7 = !(_p$7.len === 0);
                                                  }
                                                  _tmp$6 = _tmp$7;
                                                }
                                                if (_tmp$6) {
                                                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "请单独检查列生成方式、约束与分批回填方案。序列列还要确认默认值和非空条件。");
                                                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, _c$2.serial ? "Serial pseudo-type expands to NOT NULL DEFAULT nextval(...) and rewrites existing tables; add a nullable integer column, attach a sequence default, backfill in bounded batches, then validate NOT NULL." : "Generated/inline-constrained column requires a reviewed schema and backfill plan.");
                                                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${table} ${a.raw};`);
                                                } else {
                                                  _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand)", `${table} ADD COLUMN ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(_c$2.name)} ${_c$2.type_sql}`);
                                                  const _bind$12 = _c$2.default_expr;
                                                  if (_bind$12 === undefined) {
                                                  } else {
                                                    const _Some = _bind$12;
                                                    const _e = _Some;
                                                    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand)", `${table} ALTER COLUMN ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(_c$2.name)} SET DEFAULT ${_e.raw}`);
                                                  }
                                                  const expr = _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src6parser4ExprsE(_c$2.default_expr, (e) => e.raw), "/* choose a business-correct non-null value */ NULL");
                                                  const batch = `UPDATE ${_M0MP45local14pg_2dlockcheck3src6parser4Name3sql(_n)} SET ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(_c$2.name)} = ${expr} WHERE ctid IN (SELECT ctid FROM ${_M0MP45local14pg_2dlockcheck3src6parser4Name3sql(_n)} WHERE ${_M0FP45local14pg_2dlockcheck3src8rewriter5ident(_c$2.name)} IS NULL LIMIT 1000 FOR UPDATE SKIP LOCKED);`;
                                                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "每批单独提交，重复到没有 NULL 为止。协调应用并发写入，易失默认值可能逐行变化。");
                                                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Repeat the bounded batch in independent transactions until no NULL rows remain; coordinate concurrent application writes. No primary key is assumed. Volatile defaults may change per row.");
                                                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, batch);
                                                  if (_c$2.not_null) {
                                                    const contract = new _M0TPB5ArrayGsE([], 0);
                                                    _M0FP45local14pg_2dlockcheck3src8rewriter9not__null(contract, _n, _c$2.name, name, pg);
                                                    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, _M0MPC15array5Array4joinGsE(contract, _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3670));
                                                  }
                                                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, "-- REVIEW GATE: backfill and later contract are in deferred_sql. They are not silently considered executed.");
                                                }
                                              } else {
                                                break _L$15;
                                              }
                                              break;
                                            }
                                            case 2: {
                                              const _SetType = _bind$11;
                                              const _col$2 = _SetType._0;
                                              const _typ = _SetType._1;
                                              const _using_expr = _SetType._3;
                                              if (_M0FP45local14pg_2dlockcheck3src5rules10safe__type(_M0MP45local14pg_2dlockcheck3src7catalog5State12column__type(state, _n, _col$2), _typ, _using_expr)) {
                                                _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 3 (Contract)", `${table} ${a.raw}`);
                                              } else {
                                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "类型转换需要影子列、双写、转换和回填验证，再协调应用切换。");
                                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Type conversion needs shadow-column dual writes, reviewed conversion/backfill and application cutover; no semantics-preserving automatic rewrite is claimed.");
                                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${table} ${a.raw};`);
                                              }
                                              break;
                                            }
                                            case 1: {
                                              break _L$17;
                                            }
                                            case 9: {
                                              break _L$17;
                                            }
                                            case 10: {
                                              break _L$17;
                                            }
                                            default: {
                                              break _L$15;
                                            }
                                          }
                                          break _L$16;
                                        }
                                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "等旧版应用全部退役后再删除或改名。");
                                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Destructive/rename contract deferred until all old application versions retire.");
                                        _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${table} ${a.raw};`);
                                      }
                                      break _L$14;
                                    }
                                    _M0FP45local14pg_2dlockcheck3src8rewriter5phase(out, "Phase 1 (Expand)", `${table} ${a.raw}`);
                                  }
                                  break _L$13;
                                }
                                _tmp$5 = ai + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            break;
                          }
                          case 13: {
                            const _Dml = _bind$8;
                            const _k = _Dml._0;
                            if (_k === "update" || _k === "delete") {
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "先核对已有回填的筛选条件，再分批独立提交。");
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Existing backfill needs reviewed batch predicates and independently committed batches.");
                              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${st.raw};`);
                            } else {
                              break _L$6;
                            }
                            break;
                          }
                          case 11: {
                            break _L$10;
                          }
                          case 14: {
                            break _L$10;
                          }
                          case 12: {
                            const _Maintenance = _bind$8;
                            const _x = _Maintenance._0;
                            if (_x === "reindex") {
                              const _x$2 = _Maintenance._2;
                              if (_x$2 === true) {
                                _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, `${st.raw};`);
                              } else {
                                break _L$8;
                              }
                            } else {
                              break _L$8;
                            }
                            break;
                          }
                          default: {
                            break _L$6;
                          }
                        }
                        break _L$11;
                      }
                      split_transactions = true;
                    }
                    break _L$9;
                  }
                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "删除或独占操作需要单独安排上线和恢复窗口。");
                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Operationally destructive/exclusive step requires explicit rollout coordination.");
                  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${st.raw};`);
                }
                break _L$7;
              }
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "请单独安排重型维护操作。");
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Heavy maintenance is outside this automatic online rewrite.");
              _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(deferred, `${st.raw};`);
            }
            break _L$5;
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(out, `${st.raw};`);
        }
        _M0MP45local14pg_2dlockcheck3src7catalog5State5apply(state, st, pg);
        break _L$4;
      }
      _tmp$4 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (split_transactions) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "预览移除了原事务。请确认回滚范围，恢复必要的 SET LOCAL 作用域。");
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "Transaction control removed in preview. Confirm rollback boundaries and re-establish any SET LOCAL scope before execution.");
    _M0MPC15array5Array6insertGsE(out, 0, "-- REVIEW: transaction boundaries changed.");
  }
  if (split_statement) {
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual_zh, "一条命令已拆为多步。先核对现有数据、对象名称和依赖，确认允许部分提交，并准备失败恢复方案。");
    _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(manual, "One command became several. Check existing data, names and dependencies. Approve partial commits and recovery before running phases.");
  }
  return new _M0TP45local14pg_2dlockcheck3src8rewriter4Plan(sql, _M0MPC15array5Array4joinGsE(out, _M0FP45local14pg_2dlockcheck3src8rewriter8generateN6recordS3671), manual, manual_zh, deferred, split_transactions || split_statement, manual.len === 0);
}
function _M0MP45local14pg_2dlockcheck3src8rewriter4Plan17preserves__intent(p, source) {
  const guards = _M0FP45local14pg_2dlockcheck3src8rewriter12guard__lines(source);
  const prefix = guards.len === 0 ? "" : `${_M0MPC15array5Array4joinGsE(guards, _M0MP45local14pg_2dlockcheck3src8rewriter4Plan17preserves__intentN6recordS3807)}\n`;
  let _tmp;
  if (p.sql.length < prefix.length) {
    _tmp = true;
  } else {
    const _p = _M0FP45local14pg_2dlockcheck3src6common5slice(p.sql, 0, prefix.length);
    _tmp = !(_p === prefix);
  }
  if (_tmp) {
    return false;
  }
  const body = _M0FP45local14pg_2dlockcheck3src6common5slice(p.sql, prefix.length, p.sql.length);
  if (body === p.original) {
    return true;
  }
  const target = _M0FP45local14pg_2dlockcheck3src6parser5parse(body);
  let _tmp$2;
  const _p = target.diagnostics;
  if (!(_p.len === 0)) {
    _tmp$2 = true;
  } else {
    _tmp$2 = target.statements.len !== source.statements.len;
  }
  if (_tmp$2) {
    return false;
  }
  let pos = 0;
  const pieces = new _M0TPB5ArrayGsE([], 0);
  const _bind = target.statements;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$3 = 0;
  while (true) {
    const idx = _tmp$3;
    if (idx < _bind$2) {
      const st = _bind$3[idx];
      _L: {
        const _bind$4 = source.statements;
        if (idx < 0 || idx >= _bind$4.len) {
          $panic();
        }
        const original = _bind$4.buf[idx];
        if (original.raw === st.raw) {
          break _L;
        }
        const _bind$5 = st.kind;
        if (_bind$5.$tag === 9) {
          const _CreateIndex = _bind$5;
          const _ix = _CreateIndex._0;
          if (!_ix.concurrent || !_M0FP45local14pg_2dlockcheck3src8rewriter15ordinary__index(original)) {
            return false;
          }
          const tokens = _M0FP45local14pg_2dlockcheck3src5lexer3lex(st.raw).tokens;
          let _tmp$4;
          if (tokens.len < 3) {
            _tmp$4 = true;
          } else {
            let _tmp$5;
            if (2 >= tokens.len) {
              $panic();
            }
            if (_M0IP016_24default__implPB2Eq10not__equalGRP45local14pg_2dlockcheck3src5lexer9TokenKindE(tokens.buf[2].kind, 0)) {
              _tmp$5 = true;
            } else {
              if (2 >= tokens.len) {
                $panic();
              }
              const _p$2 = tokens.buf[2].norm;
              const _p$3 = "concurrently";
              _tmp$5 = !(_p$2 === _p$3);
            }
            _tmp$4 = _tmp$5;
          }
          if (_tmp$4) {
            return false;
          }
          const _tmp$5 = st.span.start_offset;
          if (1 >= tokens.len) {
            $panic();
          }
          const start = _tmp$5 + tokens.buf[1].span.end_offset | 0;
          const _tmp$6 = st.span.start_offset;
          if (2 >= tokens.len) {
            $panic();
          }
          const end = _tmp$6 + tokens.buf[2].span.end_offset | 0;
          const _p$2 = _M0FP45local14pg_2dlockcheck3src6common5slice(body, start, end);
          const _p$3 = " CONCURRENTLY";
          if (!(_p$2 === _p$3)) {
            return false;
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(pieces, _M0FP45local14pg_2dlockcheck3src6common5slice(body, pos, start));
          pos = end;
        } else {
          return false;
        }
        break _L;
      }
      _tmp$3 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGRP45local14pg_2dlockcheck3src5lexer5TokenEE(pieces, _M0FP45local14pg_2dlockcheck3src6common5slice(body, pos, body.length));
  return _M0MPC15array5Array4joinGsE(pieces, _M0MP45local14pg_2dlockcheck3src8rewriter4Plan17preserves__intentN6recordS3808) === p.original;
}
function _M0MP45local14pg_2dlockcheck3src8rewriter4Plan7certify(p, source) {
  let _tmp;
  if (p.complete) {
    let _tmp$2;
    const _p = p.original;
    const _p$2 = p.sql;
    if (!(_p === _p$2)) {
      _tmp$2 = !_M0MP45local14pg_2dlockcheck3src8rewriter4Plan17preserves__intent(p, source);
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0FP45local14pg_2dlockcheck3src8rewriter4hold(p.original, "无法逐句确认原始操作、顺序和校验条件均得到保留。请对照原文逐项审核。", "Could not verify preservation of all operations, ordering and checks. Review the original migration.");
  }
  return p;
}
function _M0FP45local14pg_2dlockcheck3src8rewriter11build__plan(sql, pg, analysis) {
  const parsed = _M0FP45local14pg_2dlockcheck3src6parser5parse(sql);
  return _M0MP45local14pg_2dlockcheck3src8rewriter4Plan7certify(_M0FP45local14pg_2dlockcheck3src8rewriter8generate(sql, pg, analysis, parsed), parsed);
}
function _M0FP45local14pg_2dlockcheck3src8rewriter8decision(before, after, p, ready) {
  const a = before.execution;
  const b = after.execution;
  const _p = p.sql;
  const _p$2 = p.original;
  const changed = !(_p === _p$2);
  let _bind_buf = ["conflict", "review", "lock", "conditional"];
  let _bind_len = 4;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const kind = _bind$2[_];
      let _tmp$2;
      if (before.statement_count === 0) {
        const _p$3 = before.parse_errors;
        _tmp$2 = _p$3.len === 0;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        break;
      }
      let _bind_buf$2 = ["original", "preview"];
      let _bind_len$2 = 2;
      const _bind$3 = _bind_len$2;
      const _bind$4 = _bind_buf$2;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$3) {
          const target = _bind$4[_$2];
          const e = target === "original" ? a : b;
          const _bind$5 = _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5rules5IssueE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(e.issues), (i) => i.kind === kind);
          if (_bind$5 === undefined) {
          } else {
            const _Some = _bind$5;
            const _i = _Some;
            const prefix = target === "original" ? "原句" : "改写后";
            let title;
            if (_i.code === "EX011") {
              title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3838;
            } else {
              if (_i.code === "EX012" && kind === "lock") {
                title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3839;
              } else {
                if (_i.code === "EX012") {
                  title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3840;
                } else {
                  if (_i.code === "EX013") {
                    title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3841;
                  } else {
                    if (_i.code === "EX015") {
                      title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3842;
                    } else {
                      if (_i.code === "EX014") {
                        title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3843;
                      } else {
                        if (_i.code === "EX009") {
                          title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3844;
                        } else {
                          if (_i.code === "EX010") {
                            title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3845;
                          } else {
                            switch (kind) {
                              case "conflict": {
                                title = _i.code === "PG005" && e.runner.send === "file" ? { _0: `${prefix}无法整批执行`, _1: `Cannot run ${target === "preview" ? "the rewrite" : "the original"} as one batch` } : { _0: `${prefix}与执行方式冲突`, _1: "Execution conflict" };
                                break;
                              }
                              case "lock": {
                                title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3846;
                                break;
                              }
                              case "conditional": {
                                title = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3847;
                                break;
                              }
                              default: {
                                title = _i.code === "EX007" ? _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3848 : _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3849;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            const risk = _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(before.diagnostics), (d) => d.rule_id === "PG003" || d.rule_id === "PG010");
            let extra;
            _L: {
              _L$2: {
                if (target === "preview") {
                  if (risk === undefined) {
                    break _L$2;
                  } else {
                    const _Some$2 = risk;
                    const _d = _Some$2;
                    extra = { _0: `${_d.message_zh}。`, _1: `${_d.message_en}. ` };
                  }
                } else {
                  break _L$2;
                }
                break _L;
              }
              extra = _M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3850;
            }
            return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([{ _0: "target", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(target) }, { _0: "code", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_i.code) }, { _0: "span", _1: _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(_i.span) }, { _0: "kind", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(kind) }, { _0: "title_zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(title._0) }, { _0: "title_en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(title._1) }, { _0: "zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(`${extra._0}${_i.zh}`) }, { _0: "en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(`${extra._1}${_i.en}`) }, { _0: "next_zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_i.next_zh) }, { _0: "next_en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_i.next_en) }], 10));
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const risk = _M0MPB4Iter11find__firstGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(_M0MPC15array5Array4iterGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(before.diagnostics), (d) => {
    if (_M0IP45local14pg_2dlockcheck3src5rules8SeverityPB2Eq5equal(d.severity, 0)) {
      const _p$3 = d.rule_id;
      const _p$4 = "PG001";
      return !(_p$3 === _p$4);
    } else {
      return false;
    }
  });
  let first;
  if (risk === undefined) {
    first = _M0MPC15array5Array3getGRP45local14pg_2dlockcheck3src5rules10DiagnosticE(before.diagnostics, 0);
  } else {
    const _Some = risk;
    const _d = _Some;
    first = _d;
  }
  let title;
  let en;
  let why;
  let reason;
  let next;
  let hint;
  _L: {
    if (before.statement_count === 0) {
      title = "粘贴迁移 SQL 开始检查";
      en = "Paste SQL to begin";
      why = "尚未识别出可检查的语句。";
      reason = "No commands detected.";
      next = "输入 SQL 或选择示例。";
      hint = "Enter SQL or choose an example.";
      break _L;
    } else {
      if (!ready && (!changed && p.manual_steps.len > 0)) {
        const _bind$3 = p.manual_steps_zh;
        if (0 >= _bind$3.len) {
          $panic();
        }
        const _tmp$2 = _bind$3.buf[0];
        const _bind$4 = p.manual_steps;
        if (0 >= _bind$4.len) {
          $panic();
        }
        title = "保留原句，需人工复核";
        en = "Keep the original and review";
        why = _tmp$2;
        reason = _bind$4.buf[0];
        next = "核对前置条件和失败后的对象状态，再安排执行。";
        hint = "Check preconditions and object state after failure before scheduling the migration.";
        break _L;
      } else {
        if (!ready && p.atomicity_changed) {
          title = "需要确认分步提交";
          en = "Confirm partial commits";
          why = "预览改变了事务或语句边界。后续失败时，已提交的更改不会自动回滚。";
          reason = "The preview changes statement or transaction boundaries. Earlier commits survive later failures.";
          next = "先核对数据、依赖和重试方案，再分步执行。检查下方待审步骤。";
          hint = "Check data, dependencies and recovery. Review the steps below before splitting the work.";
          break _L;
        } else {
          if (!ready) {
            title = "仍有步骤需要复核";
            en = "Manual work remains";
            why = "预览尚未覆盖完整迁移，或重验仍发现风险。";
            reason = "The preview is incomplete or still has blocking findings.";
            next = "检查待审 SQL、结构诊断及回填要求。不要只执行前置步骤。";
            hint = "Review deferred SQL, findings and backfill needs. Do not run the prefix alone.";
            break _L;
          } else {
            let _tmp$2;
            if (changed) {
              let _tmp$3;
              const _p$3 = before.diagnostics;
              let _tmp$4;
              let _p$4;
              _L$2: {
                _L$3: {
                  const _p$5 = _p$3.len;
                  const _p$6 = _p$3.buf;
                  let _tmp$5 = 0;
                  while (true) {
                    const _p$7 = _tmp$5;
                    if (_p$7 < _p$5) {
                      const _p$8 = _p$6[_p$7];
                      if (_p$8.rule_id === "PG003") {
                        _p$4 = true;
                        break _L$3;
                      }
                      _tmp$5 = _p$7 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$4 = false;
                  break _L$2;
                }
                _tmp$4 = _p$4;
              }
              if (_tmp$4) {
                const _p$5 = _M0FP45local14pg_2dlockcheck3src6parser5parse(p.original).statements;
                let _tmp$5;
                let _p$6;
                _L$3: {
                  _L$4: {
                    const _p$7 = _p$5.len;
                    const _p$8 = _p$5.buf;
                    let _tmp$6 = 0;
                    while (true) {
                      const _p$9 = _tmp$6;
                      if (_p$9 < _p$7) {
                        const _p$10 = _p$8[_p$9];
                        const _p$11 = _p$10.kind;
                        let _tmp$7;
                        if (_p$11.$tag === 8) {
                          const _p$12 = _p$11;
                          const _p$13 = _p$12._1;
                          let _p$14;
                          _L$5: {
                            _L$6: {
                              const _p$15 = _p$13.len;
                              const _p$16 = _p$13.buf;
                              let _tmp$8 = 0;
                              while (true) {
                                const _p$17 = _tmp$8;
                                if (_p$17 < _p$15) {
                                  const _p$18 = _p$16[_p$17];
                                  const _p$19 = _p$18.kind;
                                  let _tmp$9;
                                  if (_p$19.$tag === 7) {
                                    _tmp$9 = true;
                                  } else {
                                    _tmp$9 = false;
                                  }
                                  if (_tmp$9) {
                                    _p$14 = true;
                                    break _L$6;
                                  }
                                  _tmp$8 = _p$17 + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              _tmp$7 = false;
                              break _L$5;
                            }
                            _tmp$7 = _p$14;
                          }
                        } else {
                          _tmp$7 = false;
                        }
                        if (_tmp$7) {
                          _p$6 = true;
                          break _L$4;
                        }
                        _tmp$6 = _p$9 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _tmp$5 = false;
                    break _L$3;
                  }
                  _tmp$5 = _p$6;
                }
                _tmp$3 = _tmp$5;
              } else {
                _tmp$3 = false;
              }
              _tmp$2 = _tmp$3;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              title = "保留校验，逐句建索引";
              en = "Keep validation and send separately";
              why = "改写保留每次显式校验及原有顺序。历史数据违反约束时，校验仍会失败，之前已提交的操作不会回滚。";
              reason = "Each explicit validation stays in order. Invalid existing data still fails the check. Earlier commits survive.";
              next = "先核对存量数据和分区状态。使用同一连接，遇错停止，结束后恢复超时设置。并发建索引失败后检查无效索引。";
              hint = "Check existing rows and partitions. Stop on error, restore timeouts on the same connection and check for invalid indexes after a failed build.";
              break _L;
            } else {
              let _tmp$3;
              if (changed) {
                const _p$3 = before.diagnostics;
                let _tmp$4;
                let _p$4;
                _L$2: {
                  _L$3: {
                    const _p$5 = _p$3.len;
                    const _p$6 = _p$3.buf;
                    let _tmp$5 = 0;
                    while (true) {
                      const _p$7 = _tmp$5;
                      if (_p$7 < _p$5) {
                        const _p$8 = _p$6[_p$7];
                        if (_p$8.rule_id === "PG003") {
                          _p$4 = true;
                          break _L$3;
                        }
                        _tmp$5 = _p$7 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _tmp$4 = false;
                    break _L$2;
                  }
                  _tmp$4 = _p$4;
                }
                _tmp$3 = _tmp$4;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                title = "改写后可逐句执行";
                en = "Send the rewrite separately";
                why = "普通建索引会阻塞写入。逐句自动提交后，并发建索引可以单独执行。";
                reason = "A regular index build blocks writes. Separate autocommit sends let the concurrent build run alone.";
                next = "确认目标不是分区父表。同一连接设置超时，完成后恢复。失败后先检查是否留下无效索引。";
                hint = "Rule out a partitioned parent. Set and restore timeouts on one connection. Check for an invalid index after failure.";
                break _L;
              } else {
                if (changed) {
                  title = "改写通过执行检查";
                  en = "Rewrite passes this check";
                  why = "在当前发送方式下，改写未触发已知的执行冲突或阻断规则。";
                  reason = "The selected runner introduces no known conflict or blocking finding in the preview.";
                  next = "按实际耗时调整超时值，在同一连接执行并恢复会话设置。应用只会更新编辑器。";
                  hint = "Tune timeouts, use the same connection and restore session settings. Apply edits the local SQL only.";
                  break _L;
                } else {
                  const _p$3 = before.diagnostics;
                  let _tmp$4;
                  let _p$4;
                  _L$2: {
                    _L$3: {
                      const _p$5 = _p$3.len;
                      const _p$6 = _p$3.buf;
                      let _tmp$5 = 0;
                      while (true) {
                        const _p$7 = _tmp$5;
                        if (_p$7 < _p$5) {
                          const _p$8 = _p$6[_p$7];
                          if (_p$8.rule_id === "PG002") {
                            _p$4 = true;
                            break _L$3;
                          }
                          _tmp$5 = _p$7 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      _tmp$4 = false;
                      break _L$2;
                    }
                    _tmp$4 = _p$4;
                  }
                  if (_tmp$4) {
                    title = "建议保留原句";
                    en = "Keep the original SQL";
                    why = "未发现执行冲突，脚本没有有效的执行超时。保留原句可避免添加额外命令。";
                    reason = "No execution conflict found. No statement timeout is evident. The original is preserved without additional SET commands.";
                    next = "确认会话超时符合预期。如需单独设置，在同一连接先发送 SET，再执行原句并恢复设置。";
                    hint = "Check session timeouts. If necessary send SET separately on the same connection, then run the original and restore settings.";
                    break _L;
                  } else {
                    title = "未发现执行冲突";
                    en = "No execution conflict found";
                    why = "已保留原句。当前模式下无需自动改写。";
                    reason = "The input is unchanged. No automatic rewrite is needed for this runner.";
                    next = "查看结构诊断，并用实际数据核对约束、耗时及应用兼容性。";
                    hint = "Review findings and check constraints, timing and application compatibility with representative data.";
                    break _L;
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_M0FP45local14pg_2dlockcheck3src8rewriter8decisionN5tupleS3851, { _0: "code", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(_M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5rules10DiagnosticsE(first, (d) => d.rule_id), "")) }, { _0: "span", _1: _M0MPC16option6Option10unwrap__orGsE(_M0MPC16option6Option3mapGRP45local14pg_2dlockcheck3src5rules10DiagnosticsE(first, (d) => _M0MP45local14pg_2dlockcheck3src5lexer4Span4json(d.span)), "null") }, { _0: "kind", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(!ready ? "review" : after.warning_count > 0 ? "warning" : "ok") }, { _0: "title_zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(title) }, { _0: "title_en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(en) }, { _0: "zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(why) }, { _0: "en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(reason) }, { _0: "next_zh", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(next) }, { _0: "next_en", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(hint) }], 10));
}
function _M0MP45local14pg_2dlockcheck3src8rewriter4Plan12report__with(p, pg, seconds, mode, original) {
  const _p = p.original;
  const _p$2 = p.sql;
  const changed = !(_p === _p$2);
  const after = changed ? _M0FP45local14pg_2dlockcheck3src5rules11analyze__in(p.sql, pg, seconds, mode) : original;
  const exec = after.execution;
  const _p$3 = p.deferred_sql;
  let deferred_ok;
  let _p$4;
  _L: {
    _L$2: {
      const _p$5 = _p$3.len;
      const _p$6 = _p$3.buf;
      let _tmp = 0;
      while (true) {
        const _p$7 = _tmp;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = _M0FP45local14pg_2dlockcheck3src6parser5parse(_p$8).diagnostics;
          if (!(_p$9.len === 0)) {
            _p$4 = false;
            break _L$2;
          }
          _tmp = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      deferred_ok = true;
      break _L;
    }
    deferred_ok = _p$4;
  }
  const blocked = exec.compatibility === "conflict" || original.execution.compatibility === "conflict";
  const conditional = exec.compatibility === "conditional" || original.execution.compatibility === "conditional";
  let ready;
  if (p.complete) {
    let _tmp;
    if (after.complete) {
      let _tmp$2;
      if (original.complete) {
        let _tmp$3;
        if (deferred_ok) {
          let _tmp$4;
          if (!p.atomicity_changed) {
            let _tmp$5;
            const _p$5 = p.manual_steps;
            if (_p$5.len === 0) {
              let _tmp$6;
              const _p$6 = p.deferred_sql;
              if (_p$6.len === 0) {
                _tmp$6 = !exec.review_required && (!original.execution.review_required && (after.critical_count === 0 && after.statement_count > 0));
              } else {
                _tmp$6 = false;
              }
              _tmp$5 = _tmp$6;
            } else {
              _tmp$5 = false;
            }
            _tmp$4 = _tmp$5;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    ready = _tmp;
  } else {
    ready = false;
  }
  const status = blocked ? "EXECUTION CONFLICT" : !p.complete || (!original.complete || (!after.complete || (!deferred_ok || (p.atomicity_changed || after.statement_count === 0)))) ? "REVIEW REQUIRED" : conditional ? "CONDITIONAL" : !ready ? "REVIEW REQUIRED" : after.warning_count > 0 ? "CAUTION" : "SAFE";
  let can_apply;
  if (ready) {
    let _tmp;
    if (changed) {
      const _p$5 = exec.runner.mode;
      const _p$6 = "unknown";
      _tmp = !(_p$5 === _p$6);
    } else {
      _tmp = false;
    }
    can_apply = _tmp;
  } else {
    can_apply = false;
  }
  const _tmp = { _0: "source_sql", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(p.original) };
  const _tmp$2 = { _0: "sql", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(p.sql) };
  const _tmp$3 = { _0: "complete", _1: ready ? "true" : "false" };
  const _tmp$4 = { _0: "can_apply", _1: can_apply ? "true" : "false" };
  const _tmp$5 = { _0: "decision", _1: _M0FP45local14pg_2dlockcheck3src8rewriter8decision(original, after, p, ready) };
  const _tmp$6 = { _0: "changed", _1: changed ? "true" : "false" };
  const _p$5 = p.atomicity_changed;
  return _M0FP45local14pg_2dlockcheck3src6common3obj(new _M0TPB5ArrayGUssEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "atomicity_changed", _1: _p$5 ? "true" : "false" }, { _0: "manual_steps", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(p.manual_steps) }, { _0: "manual_steps_zh", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(p.manual_steps_zh) }, { _0: "deferred_sql", _1: _M0FP45local14pg_2dlockcheck3src6common7strings(p.deferred_sql) }, { _0: "critical_after", _1: _M0FP45local14pg_2dlockcheck3src6common3num(after.critical_count) }, { _0: "status", _1: _M0FP45local14pg_2dlockcheck3src6common5quote(status) }, { _0: "original", _1: _M0MP45local14pg_2dlockcheck3src5rules8Analysis4json(original, pg) }, { _0: "analysis", _1: _M0MP45local14pg_2dlockcheck3src5rules8Analysis4json(after, pg) }], 14));
}
function _M0FP45local14pg_2dlockcheck3src8rewriter11check__json(sql, pg, seconds, mode) {
  const original = _M0FP45local14pg_2dlockcheck3src5rules11analyze__in(sql, pg, seconds, mode);
  return _M0MP45local14pg_2dlockcheck3src8rewriter4Plan12report__with(_M0FP45local14pg_2dlockcheck3src8rewriter11build__plan(sql, pg, original), pg, seconds, mode, original);
}
function _M0FP45local14pg_2dlockcheck3src3api21analyze__runner__json(sql, pg, seconds, runner) {
  return _M0MP45local14pg_2dlockcheck3src5rules8Analysis4json(_M0FP45local14pg_2dlockcheck3src5rules11analyze__in(sql, pg, seconds, runner), pg);
}
function _M0FP45local14pg_2dlockcheck3src3api24analyze__migration__json(sql, pg_version, long_query_sec) {
  return _M0FP45local14pg_2dlockcheck3src3api21analyze__runner__json(sql, pg_version, long_query_sec, "unknown");
}
function _M0FP45local14pg_2dlockcheck3src3api22execution__check__json(sql, pg, seconds, runner) {
  return _M0FP45local14pg_2dlockcheck3src8rewriter11check__json(sql, pg, seconds, runner);
}
function _M0FP45local14pg_2dlockcheck3src3api24rewrite__migration__json(sql, pg_version) {
  return _M0FP45local14pg_2dlockcheck3src3api22execution__check__json(sql, pg_version, 15, "unknown");
}
function _M0FP45local14pg_2dlockcheck3src3api18lock__matrix__json() {
  return _M0FP45local14pg_2dlockcheck3src5locks12matrix__json();
}
function _M0FP45local14pg_2dlockcheck3src3api19queue__runner__json(sql, pg_version, long_query_sec, timeout_override_ms, mode) {
  const a = _M0FP45local14pg_2dlockcheck3src5rules11analyze__in(sql, pg_version, long_query_sec, mode);
  return timeout_override_ms > 0 ? _M0FP45local14pg_2dlockcheck3src5locks11queue__json(a.queue_lock, long_query_sec, timeout_override_ms) : a.queue;
}
function _M0FP45local14pg_2dlockcheck3src3api23queue__projection__json(sql, pg_version, long_query_sec, timeout_override_ms) {
  return _M0FP45local14pg_2dlockcheck3src3api19queue__runner__json(sql, pg_version, long_query_sec, timeout_override_ms, "statement");
}
export { _M0FP45local14pg_2dlockcheck3src3api21analyze__runner__json as analyze_runner_json, _M0FP45local14pg_2dlockcheck3src3api24analyze__migration__json as analyze_migration_json, _M0FP45local14pg_2dlockcheck3src3api22execution__check__json as execution_check_json, _M0FP45local14pg_2dlockcheck3src3api24rewrite__migration__json as rewrite_migration_json, _M0FP45local14pg_2dlockcheck3src3api18lock__matrix__json as lock_matrix_json, _M0FP45local14pg_2dlockcheck3src3api19queue__runner__json as queue_runner_json, _M0FP45local14pg_2dlockcheck3src3api23queue__projection__json as queue_projection_json }

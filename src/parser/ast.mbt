///|
#derive(Debug, Eq)
pub(all) struct Name {
  parts : Array[String]
}

///|
pub fn Name::sql(self : Name) -> String {
  self.parts
  .map(fn(s) { "\"" + s.replace_all(old="\"", new="\"\"") + "\"" })
  .join(".")
}

///|
pub fn Name::key(self : Name, schema : String) -> String {
  if self.parts.length() == 1 {
    Name::{ parts: [schema, self.parts[0]], }.sql()
  } else {
    self.sql()
  }
}

///|
#derive(Debug, Eq)
pub(all) enum ColumnType {
  Varchar(Int32?)
  Text
  Cidr
  Inet
  Named(String)
}

///|
#derive(Debug, Eq)
pub(all) enum ExprKind {
  Constant
  Stable
  Volatile
  Unknown
}

///|
#derive(Debug, Eq)
pub(all) struct Expr {
  raw : String
  kind : ExprKind
  non_null : Bool
}

///|
#derive(Debug, Eq)
pub(all) enum ConstraintKind {
  PrimaryKey
  Unique
  ForeignKey
  Check
  NotNull
}

///|
#derive(Debug, Eq)
pub(all) struct Constraint {
  name : String
  kind : ConstraintKind
  columns : Array[String]
  parent : Name?
  not_valid : Bool
  enforced : Bool
  using_index : Name?
  check_column : String?
  raw : String
}

///|
#derive(Debug, Eq)
pub(all) struct Column {
  name : String
  typ : ColumnType
  type_sql : String
  default_expr : Expr?
  not_null : Bool
  generated : Bool
  serial : Bool
  constraints : Array[Constraint]
}

///|
#derive(Debug, Eq)
pub(all) enum PartitionOp {
  Attach(Bool) // DEFAULT
  Detach
  DetachConcurrently
  Finalize
}

///|
#derive(Debug, Eq)
pub(all) enum AlterAction {
  AddColumn(Column)
  DropColumn(String)
  SetType(String, ColumnType, String, Bool)
  SetNotNull(String)
  DropNotNull(String)
  SetDefault(String, Expr?)
  AddConstraint(Constraint)
  ValidateConstraint(String)
  DropConstraint(String)
  RenameTable(String)
  RenameColumn(String, String)
  Partition(PartitionOp, Name)
  Trigger(String)
  OtherAction(String)
}

///|
#derive(Debug, Eq)
pub(all) struct Action {
  kind : AlterAction
  raw : String
  span : @lexer.Span
}

///|
#derive(Debug, Eq)
pub(all) struct IndexDef {
  name : Name
  table : Name
  columns : Array[String]
  concurrent : Bool
  conditional : Bool
  unique : Bool
  partial : Bool
  simple : Bool
}

///|
#derive(Debug, Eq)
pub(all) enum Stmt {
  Begin
  Commit
  Rollback
  Savepoint(String)
  Release(String)
  RollbackTo(String)
  Setting(String, String, Bool, Bool)
  CreateTable(Name, Array[Column], Array[Constraint], Bool, Bool)
  AlterTable(Name, Array[Action])
  CreateIndex(IndexDef)
  DropIndex(Array[Name], Bool)
  DropTable(Array[Name])
  Maintenance(String, Array[Name], Bool, Bool)
  Dml(String, Name)
  Lock(Array[Name], String)
  OtherStmt(String)
}

///|
#derive(Debug, Eq)
pub(all) struct Statement {
  kind : Stmt
  raw : String
  span : @lexer.Span
}

///|
#derive(Debug, Eq)
pub(all) struct ParseDiagnostic {
  message : String
  span : @lexer.Span
}

///|
#derive(Debug)
pub(all) struct Parsed {
  statements : Array[Statement]
  diagnostics : Array[ParseDiagnostic]
}

///|
pub fn Statement::tag(self : Statement) -> String {
  match self.kind {
    Begin => "BEGIN"
    Commit => "COMMIT"
    Rollback => "ROLLBACK"
    Savepoint(_) => "SAVEPOINT"
    Release(_) => "RELEASE"
    RollbackTo(_) => "ROLLBACK TO"
    Setting(_, _, _, _) => "SET"
    CreateTable(_, _, _, _, _) => "CREATE TABLE"
    AlterTable(_, _) => "ALTER TABLE"
    CreateIndex(_) => "CREATE INDEX"
    DropIndex(_, _) => "DROP INDEX"
    DropTable(_) => "DROP TABLE"
    Maintenance(k, _, _, _) => k.to_upper()
    Dml(k, _) => k.to_upper()
    Lock(_, _) => "LOCK"
    OtherStmt(h) => "OTHER " + h
  }
}

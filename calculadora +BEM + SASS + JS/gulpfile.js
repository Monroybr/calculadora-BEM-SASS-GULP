const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const sourcemaps = require('gulp-sourcemaps');

const paths = {
  scss: {
    src: 'scss/calculadora.scss',
    watch: 'scss/**/*.scss',
    dest: 'build/css'
  }
};

function compilarSass() {
  return gulp
    .src(paths.scss.src)
    .pipe(sourcemaps.init())
    .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
    .pipe(autoprefixer({ overrideBrowserslist: ['last 2 versions'] }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.scss.dest));
}

function watchArchivos() {
  gulp.watch(paths.scss.watch, compilarSass);
}

const build = gulp.series(compilarSass);
const watch = gulp.series(compilarSass, watchArchivos);

exports.sass = compilarSass;
exports.watch = watch;
exports.build = build;
exports.default = build;

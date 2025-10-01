module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        less: {
            development: {
                files: {
                    'dev/style/main.css': 'src/style/main.less'
                }
            },

            production: {
                options: {
                    compress:true
                },
                files: {
                    'dist/style/main.min.css': 'src/style/main.less'
                }
            }
        },

        replace: {
            dev: {
                options: {
                    patterns: [
                        {
                            match: 'ENDERECO_CSS',
                            replacement: './style/main.css'
                        },
                        {
                            match: 'ENDERECO_JS',
                            replacement: '../src/script/main.js'
                        }
                    ]
                },
                files: [
                    {
                        expand: true,
                        flatten: true,
                        src: ['src/index.html'],
                        dest: 'dev/'
                    }
                ]
            },

            dist: {
                options: {
                    patterns: [
                        {
                            match: 'ENDERECO_CSS',
                            replacement: './style/main.min.css'
                        },
                        {
                            match: 'ENDERECO_JS',
                            replacement: './script/main.min.js'
                        }
                    ]
                },
                files: [
                    {
                        expand: true,
                        flatten: true,
                        src: ['src/index.html'],
                        dest: 'dist/'
                    }
                ]
            }
        },

        uglify: {
            target: {
                files: {
                    'dist/script/main.min.js': 'src/script/main.js'
                }
            }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-replace');
    grunt.loadNpmTasks('grunt-contrib-uglify')

    grunt.registerTask('default', ['less:development', 'replace:dev'])
    grunt.registerTask('build', ['less:production', 'replace:dist', 'uglify'])
}
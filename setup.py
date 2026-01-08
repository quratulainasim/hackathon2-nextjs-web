from setuptools import setup, find_packages

setup(
    name="hack-2-web",
    version="0.1.0",
    packages=find_packages(include=['backend', 'backend.*']),
    install_requires=[
        # Dependencies will be installed separately
    ],
)